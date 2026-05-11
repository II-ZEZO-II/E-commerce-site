import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { AuthenticationService } from '../../core/Auth/Services/authentication-service';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../core/Services/toast-service';

@Component({
  selector: 'app-register-page',
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './register-page.html',
  styleUrl: './register-page.css',
})
export class RegisterPage {
  form = inject(FormBuilder);
  service = inject(AuthenticationService);
  router = inject(Router)
  signingUp = signal<boolean>(false);
  toast = inject(ToastService)

  registerForm: FormGroup = this.form.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(30)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['',[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
    rePassword: ['',[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
    phone: ['',[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)]]
  });

  submitForm() {
    this.signingUp.set(true);
    if(this.registerForm.valid) {
      this.service.signUp(this.registerForm.value).subscribe({
        next:(res)=>{
          this.router.navigate(["/login"])
          this.signingUp.set(false);
          this.toast.show('Account Created Succefully' , 'success')
        },
        error:(err)=>{
          console.log(err)
          this.signingUp.set(false)
          this.registerForm.reset()
          this.toast.show(err.message , 'error')
        }
      })
    }else {
      this.registerForm.markAllAsTouched()
    }
  }
}
