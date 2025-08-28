import { Component, OnInit } from '@angular/core';
import { Product } from '../../../core/interfaces/product';
import { ProductService } from '../../../Services/product.service';

@Component({
  selector: 'app-cart-model',
  standalone: true,
  imports: [],
  templateUrl: './cart-model.component.html',
  styleUrl: './cart-model.component.scss'
})
export class CartModelComponent implements OnInit{
  product?: Product;
  constructor(private productService : ProductService){}


  ngOnInit(): void {
        this.product = this.productService.getSelectedProduct();
  }
  

}
