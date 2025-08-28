import { Component, OnInit } from '@angular/core';
import { ProductItemComponent } from '../product-item/product-item.component';
import { ProductService } from '../../../Services/product.service';
import { Product } from '../../../core/interfaces/product';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [ProductItemComponent,RouterOutlet,RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit{

  constructor(private productService : ProductService){}

  Products : Product[] = [];

  getProduct(){
     this.productService.getProducts().subscribe({
      next :(res)=>{
          console.log(res);
          this.Products = res.products;
      },
      error:(err) =>{
          console.error(err);
      }
    });
  }
  ngOnInit(): void {
    this.getProduct();
  };

}
