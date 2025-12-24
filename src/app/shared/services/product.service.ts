import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {

  private products: Product[] = [
    {
      id: 1,
      name: 'iPhone 15',
      price: 89999,
      imageUrl: 'assets/images/iphone15.jpg',
      description: 'Apple iPhone 15 with A16 Bionic chip'
    },
    {
      id: 2,
      name: 'Samsung Galaxy S23',
      price: 74999,
      imageUrl: 'assets/images/galaxy-s23.jpg',
      description: 'Flagship Android smartphone from Samsung'
    },
    {
      id: 3,
      name: 'Sony WH-1000XM5',
      price: 29999,
      imageUrl: 'assets/images/sony-wh1000xm5.jpg',
      description: 'Industry-leading noise cancelling headphones'
    },
    {
      id: 4,
      name: 'MacBook Air M2',
      price: 109999,
      imageUrl: 'assets/images/macbook-air-m2.jpg',
      description: 'Apple’s thinnest laptop with M2 power'
    }
  ];

  getProducts(): Observable<Product[]> {
    return of(this.products);
  }

  getProductById(id: number): Product {
  return this.products.find(p => p.id === id)!;
}
}
