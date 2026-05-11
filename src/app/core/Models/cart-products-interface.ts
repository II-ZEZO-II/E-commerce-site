import { ProductsInterface } from "./products-interface";

export interface CartProductsInterface {
  count: number;
  _id: string;
  product: ProductsInterface;
  price: number;
}
