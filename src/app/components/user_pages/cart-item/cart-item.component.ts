import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CartItem } from '../../../core/interfaces/cart-item';

@Component({
  selector: 'app-cart-item',
  standalone: true,
  imports: [],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.scss'
})
export class CartItemComponent {

  @Input() cartItem!: CartItem;   // the ! used to intialize the var and ensure it will be inserted a value in it 
                            // otherwise must be defined with an intial value 

  @Output() updateQuantity = new EventEmitter<{id: String, change: number}>();

  changeQuantity(change: number) {
    this.updateQuantity.emit({ id : this.cartItem._id, change });
  }
}
