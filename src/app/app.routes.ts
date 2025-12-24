import { Routes } from '@angular/router';
import { ProductListComponent } from './products/product-list/product-list.component';
import { ProductDetailComponent } from './products/product-detail/product-detail.component';
import { CartPageComponent } from './cart/cart-page/cart-page.component';
import { WishlistPageComponent } from './wishlist/wishlist-page/wishlist-page.component';
import { CheckoutPageComponent } from './checkout/checkout-page/checkout-page.component';
import { OrderSuccessComponent } from './order/order-success/order-success.component';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductListComponent },
  { path: 'product/:id', component: ProductDetailComponent },
  { path: 'cart', component: CartPageComponent },
  { path: 'wishlist', component: WishlistPageComponent },
  { path: 'checkout', component: CheckoutPageComponent },
  { path: 'order-success', component: OrderSuccessComponent },
  { path: '**', redirectTo: 'products' }
];
