import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, inject, signal, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthenticationService } from '../../core/Auth/Services/authentication-service';
import { FavouritesService } from '../../core/Services/favourites-service';
import { ToastService } from '../../core/Services/toast-service';

@Component({
  selector: 'app-login-page',
  imports: [RouterLink, ReactiveFormsModule, CommonModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {
  form = inject(FormBuilder);
  service = inject(AuthenticationService);
  favService = inject(FavouritesService);
  router = inject(Router);
  platformId = inject(PLATFORM_ID);
  signingIn = signal<boolean>(false);
  toast = inject(ToastService);

  loginForm: FormGroup = this.form.group({
    email: ['', [Validators.required, Validators.email]],
    password: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
      ],
    ],
  });
  submitForm() {
    this.signingIn.set(true);
    if (this.loginForm.valid) {
      this.service.signIn(this.loginForm.value).subscribe({
        next: (res) => {
          this.router.navigate(['/home']);
          if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('userToken', res.token);
            localStorage.setItem('userData', JSON.stringify(res.user));
          }
          this.service.isLogged.set(true);
          this.signingIn.set(false);
          this.toast.show('logged In succesfully', 'success');
        },
        error: (err) => {
          this.signingIn.set(false);
          this.toast.show(err.error.message,"error")
          this.loginForm.reset()
        },
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
