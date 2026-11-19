import { Component, inject } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { AbstractControl, FormBuilder } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import {
  Observable,
  catchError,
  debounceTime,
  distinctUntilChanged,
  map,
  of,
  shareReplay,
  switchMap,
} from "rxjs";
import { Cv } from "../model/cv";
import { CvService } from "../services/cv.service";

@Component({
  selector: "app-autocomplete",
  templateUrl: "./autocomplete.component.html",
  styleUrls: ["./autocomplete.component.css"],
})
export class AutocompleteComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly cvService = inject(CvService);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly toastr = inject(ToastrService);

  form = this.formBuilder.nonNullable.group({ search: [""] });

  get search(): AbstractControl<string> {
    return this.form.controls.search;
  }

  cvs$: Observable<Cv[]> = this.search.valueChanges.pipe(
    debounceTime(300),
    map((value) => value.trim()),
    distinctUntilChanged(),
    switchMap((name) =>
      name.length > 0
        ? this.cvService.selectByName(name).pipe(
            catchError(() => {
              this.toastr.error(
                "Problème lors de la recherche des CVs. Veuillez réessayer."
              );
              return of([]);
            })
          )
        : of([])
    ),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  constructor() {
    this.cvService.selectCv$.pipe(takeUntilDestroyed()).subscribe((cv) => {
      this.router.navigate([cv.id], { relativeTo: this.activatedRoute });
    });
  }
}
