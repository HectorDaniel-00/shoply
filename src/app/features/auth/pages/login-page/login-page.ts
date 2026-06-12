import { Component, inject, signal } from '@angular/core';
import { form, FormField, submit, required, email, minLength } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'login-page',
  imports: [FormField, RouterLink],
  templateUrl: './login-page.html',
})
export class LoginPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  protected readonly errorMessage = signal('');

  protected readonly model = signal({
    email: '',
    password: '',
  });

  protected readonly loginForm = form(this.model, (s) => {
    required(s.email, { message: 'El correo es obligatorio' });
    email(s.email, { message: 'Correo inválido' });
    required(s.password, { message: 'La contraseña es obligatoria' });
    minLength(s.password, 6, { message: 'Mínimo 6 caracteres' });
  });

  protected onSubmit(): void {
    submit(this.loginForm, async () => {
      this.errorMessage.set('');
      const { email, password } = this.model();
      const success = this.authService.login(email, password);
      if (success) {
        await this.router.navigateByUrl('/dashboard');
      } else {
        this.errorMessage.set('Correo o contraseña incorrectos');
      }
    });
  }
}
