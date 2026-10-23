import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Cv } from '../model/cv';
import { CvService } from '../services/cv.service';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../auth/services/auth.service';
import { DefaultImagePipe } from '../pipes/default-image.pipe';

@Component({
    selector: 'app-details-cv',
    templateUrl: './details-cv.component.html',
    styleUrls: ['./details-cv.component.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [DefaultImagePipe]
})
export class DetailsCvComponent implements OnInit {
  readonly cv;

  constructor(
    private cvService: CvService,
    private activatedRoute: ActivatedRoute,
    public authService: AuthService
  ) {
    this.cv = this.cvService.cvDetails;
  }

  ngOnInit() {
    const id = this.activatedRoute.snapshot.params['id'];
    this.cvService.loadCvById(+id);
  }
  deleteCv(cv: Cv) {
    this.cvService.removeCv(cv);
  }
}
