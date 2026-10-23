import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CredentialsDto } from '../dto/credentials.dto';
import { LoginResponseDto } from '../dto/login-response.dto';
import { API } from '../../../config/api.config';
import { APP_ROUTES } from '../../../config/routes.config';

export interface AuthUser {
  id: number;
  email: string;
}

export const AUTH_TOKEN_KEY = 'token';
export const AUTH_USER_KEY = 'authUser';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly toastr = inject(ToastrService);

  private readonly _user = signal<AuthUser | null>(null);

  readonly user = this._user.asReadonly();
  readonly isAuthenticated = computed(() => this._user() !== null);
  readonly userId = computed(() => this._user()?.id ?? null);
  readonly email = computed(() => this._user()?.email ?? null);

  login(credentials: CredentialsDto): void {
    this.http.post<LoginResponseDto>(API.login, credentials).subscribe({
      next: (response) => {
        const user: AuthUser = {
          id: response.userId,
          email: credentials.email,
        };
        this.persistSession(response.id, user);
        this._user.set(user);
        this.toastr.success(`Bienvenu chez vous :)`);
        this.router.navigate([APP_ROUTES.cv]);
      },
      error: () => {
        this.toastr.error('Veuillez vérifier vos credentials');
      },
    });
  }

  logout(): void {
    this.clearSession();
    this.router.navigate([APP_ROUTES.login]);
    this.toastr.warning(`Au plaisir de vous revoir :(`);
  }

  restoreSession(): void {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (!token) {
      return;
    }

    const storedUser = localStorage.getItem(AUTH_USER_KEY);
    const user = storedUser ? this.readStoredUser(storedUser) : null;

    if (user) {
      this._user.set(user);
    } else {
      this.clearSession();
    }
  }

  private readStoredUser(value: string): AuthUser | null {
    try {
      const user = JSON.parse(value) as AuthUser;
      return typeof user.id === 'number' && typeof user.email === 'string'
        ? user
        : null;
    } catch {
      return null;
    }
  }

  private persistSession(token: string, user: AuthUser): void {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  }

  private clearSession(): void {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
    this._user.set(null);
  }
}
