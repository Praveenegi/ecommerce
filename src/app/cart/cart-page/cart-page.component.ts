import { Component } from '@angular/core';
import { CommonModule, NgIf, NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../shared/services/cart.service';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, RouterLink, NgIf, NgFor],
  templateUrl: './cart-page.component.html',
})
export class CartPageComponent {

  items: any[] = [];
  total: number = 0;

  constructor(private cartService: CartService) { this.loadCart(); }

  loadCart() {
    this.cartService.items$.subscribe(cartItems => {
      this.items = cartItems;
      this.total = this.cartService.getTotal();
    });
  }

  updateQty(item: any, change: number) {
    this.cartService.updateQuantity(item.id, change);
    this.loadCart();
  }

  removeItem(item: any) {
    this.cartService.removeItem(item.id);
    this.loadCart();
  }
}
