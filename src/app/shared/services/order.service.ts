import { Injectable } from '@angular/core';
import { Order } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private lastOrder?: Order;

  setOrder(order: Order): void {
    this.lastOrder = order;
  }

  getLastOrder(): Order | undefined {
    return this.lastOrder;
  }
}
