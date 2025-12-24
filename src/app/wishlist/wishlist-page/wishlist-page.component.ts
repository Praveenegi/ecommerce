import { Component } from '@angular/core';
import { CommonModule, NgIf, NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WishlistService } from '../../shared/services/wishlist.service';
import { CartService } from '../../shared/services/cart.service';

@Component({
  selector: 'app-wishlist-page',
  standalone: true,
  imports: [CommonModule, RouterLink, NgIf, NgFor],
  templateUrl: './wishlist-page.component.html',
})
export class WishlistPageComponent {
  
  items: any[] = [];

  constructor(
    private wishlistService: WishlistService,
    private cartService: CartService
  ) { this.refresh(); }

  refresh() { this.items = this.wishlistService.getItems(); }

  remove(product: any) {
    this.wishlistService.remove(product.id);
    this.refresh();
  }

  moveToCart(product: any) {
    this.cartService.addToCart(product);
    this.remove(product);
  }
}
