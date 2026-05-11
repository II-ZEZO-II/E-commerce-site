import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PaymentService } from '../../core/Services/payment-service';
import { OrderInterface } from '../../core/Models/order-interface';
import { CartProductsInterface } from '../../core/Models/cart-products-interface';

@Component({
  selector: 'app-my-orders-page',
  imports: [RouterLink, CommonModule],
  templateUrl: './my-orders-page.html',
  styleUrl: './my-orders-page.css',
})
export class MyOrdersPage implements OnInit {
  service = inject(PaymentService);
  orders = signal<OrderInterface[]>([]);
  orderItems = signal<any[]>([])

  ngOnInit(): void {
    this.getUserId();
  }
  getUserId() {
    this.service.verifyToken().subscribe({
      next: (res) => {
        this.service.userId.set(res.decoded.id);
        this.getOrders();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  expanded = signal<string | null>(null);
  toggleAccordion(orderId: string) {
    this.expanded.update((current) => (current === orderId ? null : orderId));
  }

  getOrders() {
    this.service.getUserOrders().subscribe({
      next: (res) => {
        this.orders.set(res);
        console.log(this.orders());
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
