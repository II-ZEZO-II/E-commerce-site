import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { categoriesService } from '../../../core/Services/categories-service';
import { CategoriesInterface } from '../../../core/Models/categories-interface';

@Component({
  selector: 'app-categories-section',
  imports: [RouterLink],
  templateUrl: './categories-section.html',
  styleUrl: './categories-section.css',
})
export class CategoriesSection {
  Service = inject(categoriesService);
  router = inject(Router)

  ngOnInit(): void {
    this.getCategories();
  }

  categories = signal<CategoriesInterface[]>([]);
  getCategories() {
    this.Service.getAllCategories().subscribe({
      next: (res) => {
        this.categories.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  showCategory(categoryId: string) {
    this.router.navigate(['category-products', categoryId]);
  }
}
