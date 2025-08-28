import { Component, Input } from '@angular/core';
import { Product } from '../../../core/interfaces/product';
import { ProductService } from '../../../Services/product.service';
import { Router } from '@angular/router';
import { CartModelComponent } from '../cart-model/cart-model.component';

@Component({
  selector: 'app-product-item',
  standalone: true,
  imports: [CartModelComponent],
  templateUrl: './product-item.component.html',
  styleUrl: './product-item.component.scss'
})
export class ProductItemComponent {
  constructor(private productService: ProductService , private router: Router){}

  @Input() product!:Product   // for getting product from shop

  selectedProduct : Product | undefined;

  
  
  viewDetails(product: Product) {
        this.productService.setSelectedProduct(product);
        this.router.navigate(['/products', product._id]); // navigate to details page
  }
  addToCart(product : Product){
    this.selectedProduct = product;
    
  }

}
