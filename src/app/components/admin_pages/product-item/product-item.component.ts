import { Component, Input } from '@angular/core';
import { Product } from '../../../core/interfaces/product';
import { ProductService } from '../../../Services/product.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-item',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-item.component.html',
  styleUrl: './product-item.component.scss'
})
export class ProductItemComponent {

  constructor(private productService : ProductService){};

  @Input() product !: Product;

  removeProduct(){
      const productId = this.product._id
      this.productService.deleteProduct(productId);
  }
}
