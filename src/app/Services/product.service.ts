import { Injectable } from '@angular/core';
import { Product } from '../core/interfaces/product';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor(private _HttpClient: HttpClient) { }


  PRODUCTS : Product[] = [];

  res !: Observable<Product[]> 

  getProducts(): Observable<any> {
  return this._HttpClient.get('http://localhost:3000/products');
  }

  private getHeaders(): HttpHeaders {
      const token = localStorage.getItem('token');
      return new HttpHeaders({
        'token': `${token}`
      });
  }

  addProduct(productData: any){
    console.log(this.getHeaders());
    console.log(productData);
    return this._HttpClient.post('http://localhost:3000/product', productData, {headers: this.getHeaders()});
  }

  deleteProduct(productId: String){
    return this._HttpClient.delete(`http://localhost:3000/product/${productId}`,{headers: this.getHeaders()});
  }
  updateProduct(product : Product){
    return this._HttpClient.put(`http://localhost:3000/product/${product._id}`,{product},{headers: this.getHeaders()});
  }
  addReview(productId : String , userId : String ,rating : Number ,comment : String = ""){
    return this._HttpClient.post(`http://localhost:3000/product/${productId}/addreview`,{userId,rating,comment});
  }


  private selectedProduct?: Product;

  setSelectedProduct(product: Product) {
    this.selectedProduct = product;
  }

  getSelectedProduct(): Product | undefined {
    return this.selectedProduct;
  }
}
