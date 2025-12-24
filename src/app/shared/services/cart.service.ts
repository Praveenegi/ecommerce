import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {

  private itemsSubject = new BehaviorSubject<any[]>([]);
  items$ = this.itemsSubject.asObservable();

  totalItems$ = this.items$.pipe(
    map(items => items.reduce((sum, p) => sum + p.quantity, 0))
  );

  totalAmount$ = this.items$.pipe(
    map(items => items.reduce((sum, p) => sum + p.price * p.quantity, 0))
  );

  addToCart(product: Product) {
    const items = [...this.itemsSubject.value];
    const existing = items.find(i => i.id === product.id);

    existing ? existing.quantity++ : items.push({ ...product, quantity: 1 });
    this.itemsSubject.next(items);
  }

  updateQuantity(productId: number, change: number) {
    const updated = this.itemsSubject.value.map(item =>
      item.id === productId
        ? { ...item, quantity: Math.max(1, item.quantity + change) }
        : item
    );
    this.itemsSubject.next(updated);
  }

  removeItem(productId: number) {
    this.itemsSubject.next(
      this.itemsSubject.value.filter(p => p.id !== productId)
    );
  }

  clearCart() {
    this.itemsSubject.next([]);
  }

  getTotal(): number {
    return this.itemsSubject.value.reduce(
      (sum, p) => sum + p.price * p.quantity, 0
    );
  }
}
