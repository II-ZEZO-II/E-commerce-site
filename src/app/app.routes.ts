import { guestGuard } from './core/Auth/Guards/guest-guard';
import { Routes } from '@angular/router';
import { userGuard } from './core/Auth/Guards/user-guard-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home-page/home-page').then((c) => c.HomePage),
    title: 'home',
  },

  {
    path: 'home',
    loadComponent: () => import('./features/home-page/home-page').then((c) => c.HomePage),
    title: 'home',
  },

  {
    path: 'profile',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/profile/profile').then((c) => c.Profile),
    title: 'Profile',
    children: [
      {
        path: '',
        redirectTo: 'my-addresses',
        pathMatch: 'full',
      },
      {
        path: 'my-addresses',
        canActivate: [guestGuard],
        loadComponent: () =>
          import('./features/profile/address-page/address-page').then((c) => c.AddressPage),
        title: 'My Addresses',
      },
      {
        path: 'settings',
        canActivate: [guestGuard],
        loadComponent: () =>
          import('./features/profile/settings-page/settings-page').then((c) => c.SettingsPage),
        title: 'Settings',
      },
    ],
  },

  {
    path: 'shop',
    loadComponent: () => import('./features/shop-page/shop-page').then((c) => c.ShopPage),
    title: 'shop',
  },

  {
    path: 'product-details/:id',
    loadComponent: () =>
      import('./features/product-details-page/product-details-page').then(
        (c) => c.ProductDetailsPage,
      ),
    title: 'product details',
  },

  {
    path: 'brand-products/:id',
    loadComponent: () =>
      import('./features/specific-brand/specific-brand').then((c) => c.SpecificBrand),
    title: 'products',
  },

  {
    path: 'category-products/:id',
    loadComponent: () =>
      import('./features/specific-category/specific-category').then((c) => c.SpecificCategory),
    title: 'products',
  },

  {
    path: 'payment/:id',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/payment-page/payment-page').then((c) => c.PaymentPage),
    title: 'checkout',
  },

  {
    path: 'all-categories',
    loadComponent: () =>
      import('./features/all-categories-page/all-categories-page').then((c) => c.AllCategoriesPage),
    title: 'Categories',
  },

  {
    path: 'brands',
    loadComponent: () => import('./features/brands-page/brands-page').then((c) => c.BrandsPage),
    title: 'Brands',
  },

  {
    path: 'favourites',
    loadComponent: () =>
      import('./features/favourites-page/favourites-page').then((c) => c.FavouritesPage),
    title: 'Wishlist',
  },

  {
    path: 'my-orders',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./features/my-orders-page/my-orders-page').then((c) => c.MyOrdersPage),
    title: 'My Orders',
  },

  {
    path: 'cart',
    loadComponent: () => import('./features/cart-page/cart-page').then((c) => c.CartPage),
    title: 'Cart',
  },

  {
    path: 'login',
    canActivate: [userGuard],
    loadComponent: () => import('./features/login-page/login-page').then((c) => c.LoginPage),
    title: 'Login',
  },

  {
    path: 'register',
    canActivate: [userGuard],
    loadComponent: () =>
      import('./features/register-page/register-page').then((c) => c.RegisterPage),
    title: 'Register',
  },

  {
    path: 'updatePass',
    canActivate: [userGuard],
    loadComponent: () =>
      import('./features/forgetpassword-page/forgetpassword-page').then(
        (c) => c.ForgetpasswordPage,
      ),
    title: 'Forget Password',
  },

  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found-page/not-found-page').then((c) => c.NotFoundPage),
    title: 'Page Not Found',
  },
];
