import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { AuthService } from '../../auth/services/auth.service';
import { CvService } from '../services/cv.service';
import { DetailsCvComponent } from './details-cv.component';

describe('DetailsCvComponent', () => {
  let component: DetailsCvComponent;
  let fixture: ComponentFixture<DetailsCvComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [DetailsCvComponent],
    providers: [
      {
        provide: AuthService,
        useValue: { isAuthenticated: () => false },
      },
      {
        provide: CvService,
        useValue: {
          cvDetails: signal(null),
          loadCvById: () => undefined,
          removeCv: () => undefined,
        },
      },
      {
        provide: ActivatedRoute,
        useValue: { snapshot: { params: { id: '1' } } },
      },
    ],
})
    .compileComponents();

    fixture = TestBed.createComponent(DetailsCvComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
