import { BrandsInterface } from './brands-interface';
import { CategoriesInterface } from './categories-interface';
import { ReviewsInterface } from './reviews-interface';
import { SubCategoryInterface } from './sub-category-interface';

export interface ProductsInterface {
  _id: string;
  id: string;
  title: string;
  slug: string;
  description: string;

  price: number;
  priceAfterDiscount?: number;

  quantity: number;
  sold: number;

  imageCover: string;
  images: string[];

  ratingsAverage: number;
  ratingsQuantity: number;

  createdAt: string;
  updatedAt: string;

  category: CategoriesInterface;
  brand: BrandsInterface;
  subcategory: SubCategoryInterface[];

  reviews?: ReviewsInterface[];
}
