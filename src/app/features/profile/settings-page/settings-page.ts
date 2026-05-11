import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, inject, PLATFORM_ID, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../../core/Services/user-service';
import { AuthenticationService } from '../../../core/Auth/Services/authentication-service';
import { Router } from '@angular/router';
import { ToastService } from '../../../core/Services/toast-service';

@Component({
  selector: 'app-settings-page',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.css',
})
export class SettingsPage {
  form = inject(FormBuilder);
  service = inject(UserService);
  platform = inject(PLATFORM_ID);
  router = inject(Router);
  authService = inject(AuthenticationService);
  toast = inject(ToastService);

  userRole = signal<string | null>(null);
  userName = signal<string | null>(null);
  userId = signal<string | null>(null);

  ngOnInit() {
    const data = localStorage.getItem('userData');

    if (data) {
      const parsed = JSON.parse(data);
      this.userRole.set(parsed.role);
      this.userName.set(parsed.name);
      this.dataForm.patchValue({
        name: parsed.name,
      });
    }

    this.getuserId();
  }

  getuserId() {
    this.service.getUser(this.userName()!).subscribe({
      next: (res) => {
        this.userId.set(res.users[0]._id);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  dataForm: FormGroup = this.form.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(30)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
  });

  updateData() {
    if (this.dataForm.valid) {
      this.service.updateData(this.dataForm.value).subscribe({
        next: (res) => {
          console.log(res);
          this.toast.show(res.message , 'success')
        },
        error: (err) => {
          console.log(err);
          this.toast.show(err.error.errors.msg,'error')
          this.dataForm.reset();
        },
      });
    } else {
      this.dataForm.markAllAsTouched();
      this.dataForm.reset()
    }
  }

  passwordForm: FormGroup = this.form.group({
    currentPassword: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
      ],
    ],
    password: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
      ],
    ],
    rePassword: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
      ],
    ],
  });

  updatingPass = signal<boolean>(false);
  updatePassword() {
    this.updatingPass.set(true);
    if (this.passwordForm.valid) {
      this.service.updatePassword(this.passwordForm.value).subscribe({
        next: (res) => {
          this.passwordForm.reset();
          if (isPlatformBrowser(this.platform)) {
            localStorage.removeItem('userToken');
            localStorage.removeItem('userData');
          }
          this.updatingPass.set(false);
          this.authService.isLogged.set(false);
          this.router.navigate(['/login']);
          this.toast.show('Password updated successfully, Please login again', 'success');
        },
        error: (err) => {
          console.log(err.error.errors.msg);
          this.passwordForm.reset();
          this.updatingPass.set(false);
          this.toast.show(err.error.errors.msg, 'error');
        },
      });
    } else {
      this.passwordForm.markAllAsTouched();
      this.updatingPass.set(false);
    }
  }
}
