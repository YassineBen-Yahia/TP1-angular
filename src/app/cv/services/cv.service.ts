import { Injectable, signal, inject } from "@angular/core";
import { Cv } from "../model/cv";
import { Observable } from "rxjs";
import { HttpClient, HttpParams } from "@angular/common/http";
import { API } from "../../../config/api.config";
import { Router } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import { APP_ROUTES } from "../../../config/routes.config";

@Injectable({
  providedIn: "root",
})
export class CvService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly toastr = inject(ToastrService);

  private readonly fakeCvs: Cv[] = [
    new Cv(1, "aymen", "sellaouti", "teacher", "as.jpg", "1234", 40),
    new Cv(2, "skander", "sellaouti", "enfant", "       ", "1234", 4),
  ];

  private readonly _cvs = signal<Cv[]>([]);
  private readonly _selectedCv = signal<Cv | null>(null);
  private readonly _cvDetails = signal<Cv | null>(null);

  readonly cvs = this._cvs.asReadonly();
  readonly selectedCv = this._selectedCv.asReadonly();
  readonly cvDetails = this._cvDetails.asReadonly();

  /**
   *
   * Retourne un liste fictive de cvs
   *
   * @returns CV[]
   *
   */
  getFakeCvs(): Cv[] {
    const cvs = [...this.fakeCvs];
    this._cvs.set(cvs);
    return cvs;
  }

  /**
   *
   * Retourne la liste des cvs de l'API
   *
   * @returns CV[]
   *
   */
  loadCvs(): void {
    this.http.get<Cv[]>(API.cv).subscribe({
      next: (cvs) => this._cvs.set(cvs),
      error: () => {
        this.getFakeCvs();
        this.toastr.error(`
          Attention!! Les données sont fictives, problème avec le serveur.
          Veuillez contacter l'admin.`);
      },
    });
  }

  /**
   *
   * supprime un cv par son id de l'API
   *
   * @param id: number
   * @returns CV[]
   *
   */
  removeCv(cv: Cv): void {
    this.http.delete<void>(API.cv + cv.id).subscribe({
      next: () => {
        this._cvs.update((cvs) => cvs.filter((item) => item.id !== cv.id));
        if (this._selectedCv()?.id === cv.id) {
          this._selectedCv.set(null);
        }
        this._cvDetails.set(null);
        this.toastr.success(`${cv.name} supprimé avec succès`);
        this.router.navigate([APP_ROUTES.cv]);
      },
      error: () => {
        this.toastr.error(
          `Problème avec le serveur veuillez contacter l'admin`
        );
      },
    });
  }

  addCv(cv: Cv): void {
    this.http.post<Cv>(API.cv, cv).subscribe({
      next: (createdCv) => {
        this._cvs.update((cvs) => [...cvs, createdCv]);
        this.toastr.success(`Le cv ${createdCv.firstname} ${createdCv.name}`);
        this.router.navigate([APP_ROUTES.cv]);
      },
      error: () => {
        this.toastr.error(
          `Une erreur s'est produite, Veuillez contacter l'admin`
        );
      },
    });
  }

  /**
   *
   * Retourne un cv par son id de l'API
   *
   * @param id: number
   * @returns CV[]
   *
   */
  loadCvById(id: number): void {
    this._cvDetails.set(null);
    this.http.get<Cv>(API.cv + id).subscribe({
      next: (cv) => this._cvDetails.set(cv),
      error: () => this.router.navigate([APP_ROUTES.cv]),
    });
  }

  /**
   *
   * Cherche un cv avec son id dans lai liste fictive de cvs
   *
   * @param id
   * @returns Cv | null
   */
  findCvById(id: number): Cv | null {
    return this._cvs().find((cv) => cv.id === id) ?? null;
  }

  /**
   *
   * Supprime un cv s'il le trouve
   *
   * @param cv : Cv
   * @returns boolean
   */
  deleteCv(cv: Cv): boolean {
    const exists = this._cvs().some((item) => item.id === cv.id);
    if (!exists) return false;

    this._cvs.update((cvs) => cvs.filter((item) => item.id !== cv.id));
    return true;
  }

  /**
   * Recherche les cvs dont le name contient la chaine name passée en paramètre
   * @param name : string
   * @returns cvs Cv[]
   */
  selectByName(name: string): Observable<Cv[]> {
    const search = `{"where":{"name":{"like":"%${name}%"}}}`;
    const params = new HttpParams().set("filter", search);
    return this.http.get<Cv[]>(API.cv, { params });
  }
  /**
   * Recherche les cvs dont la valeur est égale à la chaine passée en paramètre
   * @param property : string, la propriété sur laquelle on va requeter
   * @param value : string, la valeur de la propriété sur laquelle on va requeter
   * @returns cvs Cv[]
   */
  selectByProperty(property: string, value: string): Observable<Cv[]> {
    const search = `{"where":{"${property}":"${value}"}}`;
    const params = new HttpParams().set("filter", search);
    return this.http.get<Cv[]>(API.cv, { params });
  }

  /**
   * Sélectionne le CV courant.
   *
   * @param cv Le CV à sélectionner
   */
  selectCv(cv: Cv): void {
    this._selectedCv.set(cv);
  }
}
