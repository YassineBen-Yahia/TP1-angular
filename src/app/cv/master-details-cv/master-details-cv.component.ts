import { Component } from '@angular/core';
import { catchError, of } from 'rxjs';
import { CvService } from '../services/cv.service';

@Component({
  selector: 'app-master-details-cv',
  templateUrl: './master-details-cv.component.html',
})
export class MasterDetailsCvComponent {
  error = '';
  cvs$ = this.loadCvs();

  constructor(private cvService: CvService) {}

  refreshCvs() {
    this.error = '';
    this.cvs$ = this.loadCvs();
  }

  private loadCvs() {
    return this.cvService.getCvs().pipe(
      catchError(() => {
        this.error = 'Impossible de charger les CV. Veuillez réessayer.';
        return of([]);
      })
    );
  }
}
