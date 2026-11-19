import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Observable, Subject, of, throwError } from 'rxjs';
import { Cv } from '../model/cv';
import { CvService } from '../services/cv.service';
import { AutocompleteComponent } from './autocomplete.component';

describe('AutocompleteComponent', () => {
  let component: AutocompleteComponent;
  let fixture: ComponentFixture<AutocompleteComponent>;
  let selectCv$: Subject<Cv>;
  let selectByName: jasmine.Spy<(name: string) => Observable<Cv[]>>;
  let router: jasmine.SpyObj<Router>;
  let activatedRoute: ActivatedRoute;
  let toastr: jasmine.SpyObj<ToastrService>;

  const mockCvs = [
    new Cv(1, 'Aymen', 'Sellaouti', 'Teacher', 'as.jpg', '123456', 40),
    new Cv(2, 'Skander', 'Sellaouti', 'Student', '', '654321', 12),
  ];

  beforeEach(() => {
    selectCv$ = new Subject<Cv>();
    selectByName = jasmine
      .createSpy('selectByName')
      .and.returnValue(of(mockCvs));
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    activatedRoute = {} as ActivatedRoute;
    toastr = jasmine.createSpyObj<ToastrService>('ToastrService', ['error']);

    TestBed.configureTestingModule({
      declarations: [AutocompleteComponent],
      imports: [ReactiveFormsModule],
      providers: [
        {
          provide: CvService,
          useValue: {
            selectByName,
            selectCv$: selectCv$.asObservable(),
          },
        },
        { provide: Router, useValue: router },
        { provide: ActivatedRoute, useValue: activatedRoute },
        { provide: ToastrService, useValue: toastr },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    });

    fixture = TestBed.createComponent(AutocompleteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('debounces rapid typing and sends a single search request', fakeAsync(() => {
    let emitted: Cv[] | undefined;
    component.cvs$.subscribe((cvs) => (emitted = cvs));

    component.search.setValue('s');
    tick(100);
    component.search.setValue('se');
    tick(299);
    expect(selectByName).not.toHaveBeenCalled();

    tick(1);
    expect(selectByName).toHaveBeenCalledTimes(1);
    expect(selectByName).toHaveBeenCalledWith('se');
    expect(emitted).toEqual(mockCvs);
  }));

  it('ignores duplicate trimmed values via distinctUntilChanged', fakeAsync(() => {
    component.cvs$.subscribe();

    component.search.setValue('se');
    tick(300);
    component.search.setValue('se   ');
    tick(300);

    expect(selectByName).toHaveBeenCalledTimes(1);
  }));

  it('returns an empty list without calling the API for blank input', fakeAsync(() => {
    let emitted: Cv[] | undefined;
    component.cvs$.subscribe((cvs) => (emitted = cvs));

    component.search.setValue('   ');
    tick(300);

    expect(selectByName).not.toHaveBeenCalled();
    expect(emitted).toEqual([]);
  }));

  it('cancels previous in-flight requests via switchMap', fakeAsync(() => {
    const firstResponse$ = new Subject<Cv[]>();
    const secondResponse$ = new Subject<Cv[]>();
    selectByName.and.returnValues(firstResponse$, secondResponse$);

    let emitted: Cv[] | undefined;
    component.cvs$.subscribe((cvs) => (emitted = cvs));

    component.search.setValue('se');
    tick(300);
    component.search.setValue('sel');
    tick(300);

    firstResponse$.next([mockCvs[0]]);
    secondResponse$.next([mockCvs[1]]);

    expect(emitted).toEqual([mockCvs[1]]);
  }));

  it('recovers from API errors and keeps searching on subsequent input', fakeAsync(() => {
    selectByName.and.returnValues(
      throwError(() => new Error('network error')),
      of(mockCvs)
    );

    let emitted: Cv[] | undefined;
    component.cvs$.subscribe((cvs) => (emitted = cvs));

    component.search.setValue('err');
    tick(300);
    expect(emitted).toEqual([]);
    expect(toastr.error).toHaveBeenCalledTimes(1);

    component.search.setValue('se');
    tick(300);
    expect(emitted).toEqual(mockCvs);
  }));

  it('navigates to the child detail route when a CV is selected and unsubscribes on destroy', () => {
    selectCv$.next(mockCvs[0]);
    expect(router.navigate).toHaveBeenCalledWith([1], {
      relativeTo: activatedRoute,
    });

    router.navigate.calls.reset();
    fixture.destroy();
    selectCv$.next(mockCvs[1]);
    expect(router.navigate).not.toHaveBeenCalled();
  });
});
