import { Component } from '@angular/core';
import { ProductService } from '../../../Services/product.service';
import { Product } from '../../../core/interfaces/product';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent {
  product?: Product;

  constructor(private route:ActivatedRoute,private productService: ProductService) {}

  quantity: number = 1;

  // Method to decrease quantity
  decreaseQuantity() {
    if (this.quantity > 1) { // Prevent quantity from going below 1
      this.quantity--;
    }
  }

  // Method to increase quantity
  increaseQuantity() {
    this.quantity++;
  }
  
  ngOnInit(): void {
    this.product = this.productService.getSelectedProduct();

    // Optional: handle page reload (no product in service)
    if (!this.product) {
      const id = this.route.snapshot.paramMap.get('id');
      console.warn('No product in service. You might fetch from backend using id:', id);
    }
  }

}
