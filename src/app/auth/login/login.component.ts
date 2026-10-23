import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { CredentialsDto } from '../dto/credentials.dto';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [FormsModule]
})
export class LoginComponent {
  private readonly auth = inject(AuthService);

  login(credentials: CredentialsDto): void {
    this.auth.login(credentials);
  }
}
