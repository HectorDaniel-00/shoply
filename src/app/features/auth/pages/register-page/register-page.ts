import { Component, inject, signal } from '@angular/core';
import {
  form,
  FormField,
  submit,
  required,
  email,
  minLength,
  validate,
} from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'register-page',
  imports: [FormField, RouterLink],
  templateUrl: './register-page.html',
})
export class RegisterPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  protected readonly errorMessage = signal('');

  protected readonly model = signal({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  protected readonly registerForm = form(this.model, (s) => {
    required(s.name, { message: 'El nombre es obligatorio' });
    required(s.email, { message: 'El correo es obligatorio' });
    email(s.email, { message: 'Correo inválido' });
    required(s.password, { message: 'La contraseña es obligatoria' });
    minLength(s.password, 6, { message: 'Mínimo 6 caracteres' });
    required(s.confirmPassword, { message: 'Confirma tu contraseña' });
    validate(s.confirmPassword, ({ valueOf }) => {
      if (!valueOf(s.confirmPassword) || valueOf(s.password) === valueOf(s.confirmPassword)) {
        return undefined;
      }
      return { kind: 'mismatch', message: 'Las contraseñas no coinciden' };
    });
  });

  protected onSubmit(): void {
    submit(this.registerForm, async () => {
      this.errorMessage.set('');
      const { name, email, password } = this.model();
      const success = this.authService.register(name, email, password);
      if (success) {
        await this.router.navigateByUrl('/security/login');
      } else {
        this.errorMessage.set('Este correo ya está registrado');
      }
    });
  }
}
