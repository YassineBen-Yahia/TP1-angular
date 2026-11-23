import { CommonModule } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ToastrService } from 'ngx-toastr';
import { AppRoutingModule } from '../../app-routing.module';
import { AuthService } from '../../auth/services/auth.service';
import { API } from '../../../config/api.config';
import { DetailsCvComponent } from '../details-cv/details-cv.component';
import { Cv } from '../model/cv';
import { DefaultImagePipe } from '../pipes/default-image.pipe';
import { MasterDetailsCvComponent } from './master-details-cv.component';

describe('MasterDetailsCv routing', () => {
  const cvs = [
    new Cv(1, 'Aymen', 'Sellaouti', 'Teacher', 'as.jpg', '1234', 40),
    new Cv(2, 'Skander', 'Sellaouti', 'Student', '', '5678', 20),
  ];
  let harness: RouterTestingHarness;
  let http: HttpTestingController;
  let toastr: jasmine.SpyObj<ToastrService>;

  beforeEach(async () => {
    toastr = jasmine.createSpyObj('ToastrService', ['error', 'success']);
    await TestBed.configureTestingModule({
      imports: [CommonModule, AppRoutingModule],
      declarations: [MasterDetailsCvComponent, DetailsCvComponent, DefaultImagePipe],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ToastrService, useValue: toastr },
        { provide: AuthService, useValue: { isAuthenticated: () => true } },
      ],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
    harness = await RouterTestingHarness.create();
  });

  afterEach(() => http.verify());

  function flushList(list = cvs) {
    harness.detectChanges();
    http.expectOne(API.cv).flush(list);
    harness.detectChanges();
  }

  function details(): DetailsCvComponent {
    return harness.routeDebugElement!.query(By.directive(DetailsCvComponent)).componentInstance;
  }

  it('keeps the list and detail instances while clicking between CVs', async () => {
    const master = await harness.navigateByUrl('/master', MasterDetailsCvComponent);
    flushList();
    expect(harness.routeNativeElement!.textContent).toContain('Sélectionnez un CV');
    const links = harness.routeNativeElement!.querySelectorAll<HTMLAnchorElement>('nav a');
    expect(links.length).toBe(2);
    expect(links[0].getAttribute('href')).toBe('/master/1');
    harness.fixture.ngZone!.run(() => links[0].click());
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(TestBed.inject(Router).url).toBe('/master/1');
    http.expectOne(API.cv + '1').flush(cvs[0]);
    harness.detectChanges();
    const detail = details();
    expect(harness.routeNativeElement!.textContent).toContain(cvs[0].job);

    const sameMaster = await harness.navigateByUrl('/master/2', MasterDetailsCvComponent);
    http.expectOne(API.cv + '2').flush(cvs[1]);
    harness.detectChanges();
    expect(sameMaster).toBe(master);
    expect(details()).toBe(detail);
    expect(harness.routeNativeElement!.textContent).toContain(cvs[1].job);
    expect(harness.routeNativeElement!.querySelector('nav a.active')!.getAttribute('href'))
      .toBe('/master/2');
    http.expectNone(API.cv);
  });

  it('loads both the list and details when opening a detail URL directly', async () => {
    await harness.navigateByUrl('/master/2', MasterDetailsCvComponent);
    flushList();
    http.expectOne(API.cv + '2').flush(cvs[1]);
    harness.detectChanges();
    expect(harness.routeNativeElement!.textContent).toContain(cvs[1].job);
    expect(harness.routeNativeElement!.querySelectorAll('nav a').length).toBe(2);
  });

  it('still loads details through the existing /cv/:id route', async () => {
    const detail = await harness.navigateByUrl('/cv/1', DetailsCvComponent);
    http.expectOne(API.cv + '1').flush(cvs[0]);
    harness.detectChanges();
    expect(harness.routeNativeElement!.textContent).toContain(cvs[0].job);
    http.expectNone(API.cv);
  });

  it('cancels the old HTTP request when another CV is selected', async () => {
    await harness.navigateByUrl('/master/1', MasterDetailsCvComponent);
    flushList();
    const firstRequest = http.expectOne(API.cv + '1');
    await harness.navigateByUrl('/master/2', MasterDetailsCvComponent);
    expect(firstRequest.cancelled).toBeTrue();
    http.expectOne(API.cv + '2').flush(cvs[1]);
    harness.detectChanges();
    expect(harness.routeNativeElement!.textContent).toContain(cvs[1].job);
  });

  it('returns to the master list when a CV cannot be loaded', async () => {
    await harness.navigateByUrl('/master/99', MasterDetailsCvComponent);
    flushList();
    http.expectOne(API.cv + '99').flush({}, { status: 404, statusText: 'Not Found' });
    await harness.fixture.whenStable();
    flushList();
    expect(TestBed.inject(Router).url).toBe('/master');
    expect(toastr.error).toHaveBeenCalled();
    expect(harness.routeNativeElement!.textContent).toContain('Sélectionnez un CV');
  });

  it('rejects an invalid ID without requesting a CV', async () => {
    await harness.navigateByUrl('/master/invalid');
    await harness.fixture.whenStable();
    // The initial list subscription may be replaced as the child deactivates.
    http.match(API.cv).forEach(request => {
      if (!request.cancelled) request.flush(cvs);
    });
    http.expectNone(API.cv + 'NaN');
    expect(TestBed.inject(Router).url).toBe('/master');
  });

  it('shows a list error and allows retrying', async () => {
    await harness.navigateByUrl('/master', MasterDetailsCvComponent);
    http.expectOne(API.cv).flush({}, { status: 503, statusText: 'Unavailable' });
    harness.detectChanges();
    expect(harness.routeNativeElement!.textContent).toContain('Impossible de charger les CV');
    harness.routeNativeElement!.querySelector<HTMLButtonElement>('button')!.click();
    harness.detectChanges();
    flushList();
    expect(harness.routeNativeElement!.querySelectorAll('nav a').length).toBe(2);
    expect(harness.routeNativeElement!.querySelector('[role="alert"]')).toBeNull();
  });

  it('shows an empty state when no CVs exist', async () => {
    await harness.navigateByUrl('/master', MasterDetailsCvComponent);
    flushList([]);
    expect(harness.routeNativeElement!.textContent).toContain('Aucun CV disponible');
  });

  it('returns to the master and refreshes the list after deletion', async () => {
    await harness.navigateByUrl('/master/1', MasterDetailsCvComponent);
    flushList();
    http.expectOne(API.cv + '1').flush(cvs[0]);
    details().deleteCv(cvs[0]);
    http.expectOne({ method: 'DELETE', url: API.cv + '1' }).flush(null);
    await harness.fixture.whenStable();
    flushList([cvs[1]]);
    expect(TestBed.inject(Router).url).toBe('/master');
    expect(harness.routeNativeElement!.querySelectorAll('nav a').length).toBe(1);
  });
});
