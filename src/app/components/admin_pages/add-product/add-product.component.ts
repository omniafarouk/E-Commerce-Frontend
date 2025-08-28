import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../Services/auth.service';
import { ProductService } from '../../../Services/product.service';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.scss'
})
export class AddProductComponent {
  constructor(private router:Router, private productService:ProductService){}

  newProduct = new FormGroup({
    name: new FormControl('', [Validators.required]),
    description: new FormControl(''),
    brand: new FormControl('', [Validators.required]),
    category: new FormControl('', [Validators.required]),
    price: new FormControl('', [Validators.required]),
    stock : new FormControl('', [Validators.required])
  })

  
  addProduct(){
    if(this.newProduct.valid){
      console.log(this.newProduct);
      // Remove confirmPassword before sending
      
      this.productService.addProduct(this.newProduct.value).subscribe({
      next:(res)=>{
        console.log(res);
  
      },
      error:(err)=>{
        console.error(err);
        
      }
      });
    }
  }
}