import { CvComponent } from './cv.component';
import { Cv } from '../model/cv';
import { CvService } from '../services/cv.service';
import { LoggerService } from '../../services/logger.service';
import { ToastrService } from 'ngx-toastr';
import { Observable, Subject, firstValueFrom, of, throwError } from 'rxjs';

describe('CvComponent', () => {
  const apiCvs = [new Cv(10, 'Ada', 'Lovelace', 'Engineer', '', '12345678', 36)];
  const fallbackCvs = [new Cv(20, 'Grace', 'Hopper', 'Admiral', '', '87654321', 85)];
  let selectedCv$: Subject<Cv>;
  let getCvs: jasmine.Spy<() => Observable<Cv[]>>;
  let getFakeCvs: jasmine.Spy<() => Cv[]>;
  let toastr: Pick<ToastrService, 'error' | 'info'>;

  function createComponent(): CvComponent {
    const cvService = {
      getCvs,
      getFakeCvs,
      selectCv$: selectedCv$.asObservable(),
    } as unknown as CvService;

    return new CvComponent(
      { logger: jasmine.createSpy('logger') } as unknown as LoggerService,
      toastr as ToastrService,
      cvService,
    );
  }

  beforeEach(() => {
    selectedCv$ = new Subject<Cv>();
    getCvs = jasmine.createSpy('getCvs').and.returnValue(of(apiCvs));
    getFakeCvs = jasmine.createSpy('getFakeCvs').and.returnValue(fallbackCvs);
    toastr = {
      error: jasmine.createSpy('error'),
      info: jasmine.createSpy('info'),
    };
  });

  it('exposes CVs returned by the API to the template', async () => {
    const component = createComponent();

    await expectAsync(firstValueFrom(component.cvs$)).toBeResolvedTo(apiCvs);
  });

  it('exposes fallback CVs when loading from the API fails', async () => {
    getCvs.and.returnValue(throwError(() => new Error('offline')));
    const component = createComponent();

    await expectAsync(firstValueFrom(component.cvs$)).toBeResolvedTo(fallbackCvs);
    expect(getFakeCvs).toHaveBeenCalled();
    expect(toastr.error).toHaveBeenCalled();
  });

  it('exposes the selected CV emitted by the service', async () => {
    const component = createComponent();
    const selected = firstValueFrom(component.selectedCv$);

    selectedCv$.next(apiCvs[0]);

    await expectAsync(selected).toBeResolvedTo(apiCvs[0]);
  });
});
