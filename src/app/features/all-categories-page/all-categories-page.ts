import { Component, inject, OnInit, signal } from '@angular/core';
import { categoriesService } from '../../core/Services/categories-service';
import { CategoriesInterface } from '../../core/Models/categories-interface';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-all-categories-page',
  imports: [RouterLink],
  templateUrl: './all-categories-page.html',
  styleUrl: './all-categories-page.css',
})
export class AllCategoriesPage implements OnInit {
  service = inject(categoriesService);
  router = inject(Router)

  ngOnInit(): void {
    this.getCategories();
  }

  categories = signal<CategoriesInterface[]>([]);
  getCategories() {
    this.service.getAllCategories().subscribe({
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
