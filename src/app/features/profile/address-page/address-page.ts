import { Component, inject, OnInit, signal } from '@angular/core';
import { AddressService } from '../../../core/Services/address-service';
import { AddressInterface } from '../../../core/Models/address-interface';
import { ToastService } from '../../../core/Services/toast-service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-address-page',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './address-page.html',
  styleUrl: './address-page.css',
})
export class AddressPage implements OnInit {
  service = inject(AddressService);
  addresses = signal<AddressInterface[]>([]);
  toast = inject(ToastService);
  form = inject(FormBuilder);

  ngOnInit(): void {
    this.getAddresses();
  }

  getAddresses() {
    this.service.getAddresses().subscribe({
      next: (res) => {
        this.addresses.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  deletingId = signal<string | null>(null);
  deleteAddress(addressId: string) {
    this.deletingId.set(addressId);

    this.service.deleteAddress(addressId).subscribe({
      next: (res) => {
        this.getAddresses();
        this.toast.show(res.message, 'success');
        this.deletingId.set(null);
      },
      error: (err) => {
        this.toast.show(err.message, 'error');
        this.deletingId.set(null);
      },
    });
  }

  modal = signal<boolean>(false);
  addressForm: FormGroup = this.form.group({
    name: ['', [Validators.required,Validators.minLength(3),Validators.maxLength(30)]],
    details: ['', [Validators.required,Validators.minLength(3)]],
    phone: ['', [Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)]],
    city: ['',[Validators.minLength(3),Validators.maxLength(15)]],
  });
  openModal() {
    this.modal.set(true);
  }
  closeModal() {
    this.modal.set(false);
    this.addressForm.reset()
  }
  addAddress(){
    if(this.addressForm.valid){
      this.service.addAddress(this.addressForm.value).subscribe({
        next: (res) => {
          this.toast.show(res.message,'success')
          this.closeModal()
          this.getAddresses()
          this.addressForm.reset()
        },
        error: (err) => {
          console.log(err);
          this.toast.show(err.message,'error')
          this.addressForm.reset()
        },
      });
    }else{
      this.addressForm.markAllAsTouched()

    }
  }

}
