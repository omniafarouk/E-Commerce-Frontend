import { Component, OnInit } from '@angular/core';
import { UserService } from '../../../Services/user.service';
import { User } from '../../../core/interfaces/user';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../Services/auth.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent implements OnInit{
  constructor(private _AuthService : AuthService){}

  user !: User | undefined;

  checkoutForm!: FormGroup;
  

  ngOnInit(): void {
    this.user = this._AuthService.getUser();

    // build form
    this.checkoutForm = new FormGroup({
      city: new FormControl('', Validators.required),
      address: new FormControl('', Validators.required),
      zipcode: new FormControl('', [Validators.required,Validators.pattern('^[0-9]{5}$')])
    });

    /*
    // get user info
    this.userService.getUserProfile().subscribe(user => {
      this.user = user;
    });
    */
  }

  placeOrder() {
    if (this.checkoutForm.valid && this.user!=undefined) {
      const orderData = {
        ...this.checkoutForm.value, // city, address, zipcode
        userId: this.user._id,
        items: [] // TODO: inject cart items from cart service
      };

      console.log("Final Order Data:", orderData);
      // call orderService.placeOrder(orderData)
    }
  }
}
