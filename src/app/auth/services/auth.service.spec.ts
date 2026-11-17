import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        { provide: Router, useValue: { navigate: () => undefined } },
        {
          provide: ToastrService,
          useValue: {
            success: () => undefined,
            error: () => undefined,
            warning: () => undefined,
          },
        },
      ],
    });
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  afterEach(() => localStorage.clear());

  it('should start unauthenticated', () => {
    expect(service.isAuthenticated()).toBeFalse();
    expect(service.user()).toBeNull();
  });

  it('should restore a persisted session', () => {
    localStorage.setItem('token', 'abc');
    localStorage.setItem(
      'authUser',
      JSON.stringify({ id: 42, email: 'student@test.com' })
    );

    service.restoreSession();

    expect(service.isAuthenticated()).toBeTrue();
    expect(service.userId()).toBe(42);
    expect(service.email()).toBe('student@test.com');
  });

  it('should clear an invalid persisted session', () => {
    localStorage.setItem('token', 'abc');
    localStorage.setItem('authUser', 'not-json');

    service.restoreSession();

    expect(service.isAuthenticated()).toBeFalse();
    expect(localStorage.getItem('token')).toBeNull();
    expect(localStorage.getItem('authUser')).toBeNull();
  });

  it('should clear the session on logout', () => {
    localStorage.setItem('token', 'abc');
    localStorage.setItem(
      'authUser',
      JSON.stringify({ id: 42, email: 'student@test.com' })
    );
    service.restoreSession();

    service.logout();

    expect(service.isAuthenticated()).toBeFalse();
    expect(localStorage.getItem('token')).toBeNull();
    expect(localStorage.getItem('authUser')).toBeNull();
  });
});
