import { Injectable } from '@angular/core';
import { CartItem } from '../core/interfaces/cart-item';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Product } from '../core/interfaces/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  
  private apiUrl = 'http://localhost:3000/cart'; // your backend endpoint

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'token': `${token}`
    });
  }

  // Fetch cart items from backend
  getCartItems():  Observable<any> {
    return this.http.get(this.apiUrl, { headers: this.getHeaders() });
  }

  // Optional: Add to cart
  addToCart(productId: string): Observable<CartItem> {
    return this.http.post<CartItem>(`${this.apiUrl}/addproduct`, {product : productId} , {headers : this.getHeaders()});
  }

  removeFromCart(productId: string): Observable<any> {
    return this.http.patch<CartItem>(`${this.apiUrl}/removeproduct`,{product : productId} , {headers : this.getHeaders()});
  }

  // Optional: Update cart item quantity
  decreaseQuantity(productId: string): Observable<CartItem> {
    return this.http.patch<CartItem>(`${this.apiUrl}/decreaseQuantity`,{product : productId} , {headers : this.getHeaders()});
  }

  IncreaseQuantity(productId: string): Observable<CartItem> {
    return this.http.patch<CartItem>(`${this.apiUrl}/addProduct`, {product : productId} , {headers : this.getHeaders()});
  }
}
