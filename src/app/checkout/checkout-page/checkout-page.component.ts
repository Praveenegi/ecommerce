import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../shared/services/cart.service';

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkout-page.component.html'
})
export class CheckoutPageComponent {

  checkoutForm = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    address: new FormControl('', Validators.required),
    phone: new FormControl('', Validators.required),
  });

  items: any[] = [];
  totalAmount: number = 0;

  constructor(
    private cartService: CartService,
    private router: Router
  ) {
    this.cartService.items$.subscribe(items => {
      this.items = items;
      this.totalAmount = this.cartService.getTotal();
    });
  }

  submitOrder() {
    if (this.checkoutForm.invalid) return;

    const order = {
      id: Math.floor(100000 + Math.random() * 900000),
      estimatedDelivery: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000)
        .toDateString()
    };

    this.cartService.clearCart();

    this.router.navigate(['/order-success'], { state: { order } });
  }
}
