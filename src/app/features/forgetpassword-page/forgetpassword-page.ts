import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { AuthenticationService } from '../../core/Auth/Services/authentication-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forgetpassword-page',
  imports: [RouterLink, ReactiveFormsModule, CommonModule],
  templateUrl: './forgetpassword-page.html',
  styleUrl: './forgetpassword-page.css',
})
export class ForgetpasswordPage {
  form = inject(FormBuilder);
  service = inject(AuthenticationService);
  steps = signal<number>(1);
  router = inject(Router);

  forgotPassForm: FormGroup = this.form.group({
    email: ['', [Validators.required, Validators.email]],
  });
  forgetPassword() {
    if (this.forgotPassForm.valid) {
      this.service.forgetPass(this.forgotPassForm.value).subscribe({
        next: (res) => {
          this.steps.set(2);
        },
        error: (err) => {
          console.log(err);
        },
      });
    } else {
      this.forgotPassForm.markAllAsTouched();
    }
  }

  verifyCodeForm: FormGroup = this.form.group({
    resetCode: ['', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]],
  });
  verifyCode() {
    if (this.verifyCodeForm.valid) {
      this.service.verifyCode(this.verifyCodeForm.value).subscribe({
        next: (res) => {
          this.steps.set(3);
        },
        error: (err) => {
          console.log(err);
        },
      });
    } else {
      this.verifyCodeForm.markAllAsTouched();
    }
  }
  resendCode() {
    const reSendForm = { email :this.forgotPassForm.get('email')?.value };
    if (!reSendForm) return;
    this.service.forgetPass(reSendForm).subscribe({
      next: () => {
        console.log('Code resent');
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  resetPassForm: FormGroup = this.form.group({
    newPassword: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
      ],
    ],
  });
  resetPassword() {
    let newPassForm = {
      email: this.forgotPassForm.get('email')?.value,
      newPassword: this.resetPassForm.get('newPassword')?.value,
    };
    if (this.resetPassForm.valid) {
      this.service.resetPass(newPassForm).subscribe({
        next: (res) => {
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.log(err);
        },
      });
    } else {
      this.resetPassForm.markAllAsTouched();
    }
  }
}
