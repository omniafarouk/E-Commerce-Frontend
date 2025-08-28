import { Component, OnInit } from '@angular/core';
import { Product } from '../../../core/interfaces/product';
import { ProductItemComponent } from '../product-item/product-item.component';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../../Services/product.service';
import { SearchBarComponent } from '../search-bar/search-bar.component';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [ProductItemComponent,RouterLink,SearchBarComponent],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.scss'
})
export class ShopComponent implements OnInit{
  
    constructor(private productService: ProductService){};

    PRODUCTS :Product[] = [];

    ngOnInit(): void {
      this.productService.getProducts().subscribe({
      next:(data)=>{
        console.log(data);
        this.PRODUCTS = data.products;
  
      },
      error:(err)=>{
        console.error('Error fetching products', err);
        
      }
    });
    }
}