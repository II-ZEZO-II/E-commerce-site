import { Component, inject, OnInit, signal } from '@angular/core';
import { PaymentService } from '../../core/Services/payment-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastService } from '../../core/Services/toast-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-payment-page',
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './payment-page.html',
  styleUrl: './payment-page.css',
})
export class PaymentPage implements OnInit {
  paymentService = inject(PaymentService);
  userId = signal<string>('');
  route = inject(ActivatedRoute);
  router = inject(Router)
  cartId = signal<string>('');
  form = inject(FormBuilder);
  toast = inject(ToastService)

  ngOnInit(): void {
    const Id = this.route.snapshot.paramMap.get('id');
    if (Id) {
      this.cartId.set(Id)
    }

    this.getUserId();
  }
  getUserId() {
    this.paymentService.verifyToken().subscribe({
      next: (res) => {
        this.userId.set(res.decoded.id);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  shippingAddressForm: FormGroup = this.form.group({
    details: ['', [Validators.required, Validators.minLength(5)]],
    phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
    city: ['', [Validators.required, Validators.minLength(3)]],
  });

  submitOrder() {
    if (this.shippingAddressForm.valid){
      this.paymentService.createOrder(this.shippingAddressForm.value, this.cartId()).subscribe({
        next: (res) => {
          console.log(res);
          this.toast.show('Order Placed Successfully', 'success');
          this.router.navigate(['/my-orders']);
        },
        error: (err) => {
          console.log(err);
          this.toast.show(err.status, 'error');
        },
      });
    }else{
      this.shippingAddressForm.markAllAsTouched()
    }
  }


}
