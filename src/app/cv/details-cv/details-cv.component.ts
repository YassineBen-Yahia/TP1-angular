import { Component, ChangeDetectionStrategy, effect, inject } from '@angular/core';
import { Cv } from '../model/cv';
import { CvService } from '../services/cv.service';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../auth/services/auth.service';
import { DefaultImagePipe } from '../pipes/default-image.pipe';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Component({
    selector: 'app-details-cv',
    templateUrl: './details-cv.component.html',
    styleUrls: ['./details-cv.component.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [DefaultImagePipe]
})
export class DetailsCvComponent{
  private cvService = inject(CvService);
  private activatedRoute = inject(ActivatedRoute);

  private readonly auth = inject(AuthService);

  readonly cv = this.cvService.cvDetails;
  readonly isAuthenticated = this.auth.isAuthenticated;

  private readonly id = toSignal(
    this.activatedRoute.paramMap.pipe(map((params) => Number(params.get('id')))),
    { requireSync: true },
  );

  constructor() {
    effect(() => this.cvService.loadCvById(this.id()));
  }
  
  deleteCv(cv: Cv) {
    this.cvService.removeCv(cv);
  }
}
