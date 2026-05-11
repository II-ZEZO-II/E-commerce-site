import { CartProductsInterface } from "./cart-products-interface";
import { ShippingAddressInterface } from "./shipping-address-interface";
import { UserInterface } from "./user-interface";

export interface OrderInterface {
  shippingAddress: ShippingAddressInterface;
  taxPrice: number;
  shippingPrice: number;
  totalOrderPrice: number;
  paymentMethodType: string;
  isPaid: boolean;
  isDelivered: boolean;
  _id: string;
  user: UserInterface;
  cartItems: CartProductsInterface[];
  createdAt: string;
  updatedAt: string;
  id: number;
  __v: number;
}
