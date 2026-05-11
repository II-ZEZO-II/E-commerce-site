import { Navbar } from './features/layouts/navbar/navbar';
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FlowbiteService } from './core/Services/flowbite-service';
import { initFlowbite } from 'flowbite/lib/esm/components';
import { Footer } from './features/layouts/footer/footer';
import { ToastService } from './core/Services/toast-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('e-commerce');
  toastService = inject(ToastService);

  // use when using a flowbite component //
  constructor(private flowbiteService: FlowbiteService) {}

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }
  // ------------------------------ //
}
