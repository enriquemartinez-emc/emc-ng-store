import { Routes } from '@angular/router';
//import { authGuard } from '@core/guards/auth.guard';
import { MainLayoutComponent } from '@shared/ui/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'products', pathMatch: 'full' },
      {
        path: 'products',
        loadComponent: () =>
          import('@features/products/product-list.component').then(
            (m) => m.ProductListComponent
          ),
        title: 'Shop - All Products',
      },
      {
        path: 'products/:id',
        loadComponent: () =>
          import('@features/products/product-detail.component').then(
            (m) => m.ProductDetailComponent
          ),
        title: 'Product Details',
      },
      //   {
      //     path: 'cart',
      //     loadComponent: () =>
      //       import('@features/cart/cart-page.component').then(
      //         (m) => m.CartPageComponent
      //       ),
      //     title: 'Your Shopping Cart',
      //   },
      //   {
      //     path: 'checkout',
      //     loadComponent: () =>
      //       import('@features/checkout/checkout.component').then(
      //         (m) => m.CheckoutComponent
      //       ),
      //     canActivate: [authGuard],
      //   },
    ],
  },
  {
    path: 'login',
    loadComponent: () =>
      import('@features/auth/login.component').then((m) => m.LoginComponent),
  },
  {
    path: '**',
    redirectTo: 'products',
  },
];
