import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private readonly storageKey = 'wishlist_items';

  private load(): Product[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  private persist(items: Product[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  getItems() { return this.load(); }

  isInWishlist(id: number) {
    return this.load().some(p => p.id === id);
  }

  toggle(product: Product) {
    if (this.isInWishlist(product.id)) this.remove(product.id);
    else this.add(product);
  }

  add(product: Product) {
    const items = this.load();
    items.push(product);
    this.persist(items);
  }

  remove(id: number) {
    this.persist(this.load().filter(p => p.id !== id));
  }

  getCount() {
    return this.load().length;
  }
}
