import { Component } from '@angular/core';
import { CartItem } from '../../../core/interfaces/cart-item';
import { CartItemComponent } from '../cart-item/cart-item.component';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CartService } from '../../../Services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CartItemComponent,RouterLink,RouterOutlet],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
  constructor(private cartService : CartService){}

  CartItems : CartItem[] = [];

  TotalPrice !: Number;

  getCartItems(){  
      this.cartService.getCartItems().subscribe({
      next:(data)=>{
        console.log("Cart API Response:", data);

        this.CartItems = data.cart?.products || [];
        this.TotalPrice = data.totalPrice;
        console.log(this.CartItems);
      },
      error:(err)=>{
        console.error('Error fetching cart', err);
        
      }
    });
  }

  ngOnInit():void{
    this.getCartItems();
    console.log(this.CartItems);
  }

  get totalPrice(): Number {
    return this.TotalPrice;
    /*
  return this.CartItems.reduce((sum, product) => {
    const itemPrice = product.price * (product.quantity || 1);
    return sum + itemPrice;
  }, 0);
  */
  }
  onUpdateQuantity(event: { id: string, change: number }) {
    const item = this.CartItems.find(i => i._id === event.id);
    if (item) {
      item.quantity += event.change;
      if (item.quantity < 1) item.quantity = 1; // prevent zero/negative
      // this.updateTotalPrice();
    }
  }

}
