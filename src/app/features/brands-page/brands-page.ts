import { Component, inject, OnInit, signal } from '@angular/core';
import { BrandsService } from '../../core/Services/brands-service';
import { BrandsInterface } from '../../core/Models/brands-interface';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-brands-page',
  imports: [RouterLink],
  templateUrl: './brands-page.html',
  styleUrl: './brands-page.css',
})
export class BrandsPage implements OnInit {
  service = inject(BrandsService);
  router = inject(Router);

  ngOnInit(): void {
    this.getBrands();
  }

  brands = signal<BrandsInterface[]>([]);
  getBrands() {
    this.service.getAllBrands().subscribe({
      next: (res) => {
        this.brands.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  showBrand(brandId: string) {
    this.router.navigate(['brand-products', brandId]);
  }
}
