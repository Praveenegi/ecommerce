import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../shared/services/product.service';
import { CartService } from '../../shared/services/cart.service';
import { Router } from '@angular/router';
import { Product } from '../../shared/models/product.model';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, AsyncPipe, NgFor, NgIf, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {

  products$ = this.productService.getProducts(); // <-- now exists
  searchText: string = ''; // <-- now exists

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router
  ) {}

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }

  viewDetails(product: Product) {
    this.router.navigate(['/product', product.id]);
  }
}
