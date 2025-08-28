import { Component, Input } from '@angular/core';
import { AuthService } from '../../../Services/auth.service';
import { User } from '../../../core/interfaces/user';

@Component({
  selector: 'app-user-item',
  standalone: true,
  imports: [],
  templateUrl: './user-item.component.html',
  styleUrl: './user-item.component.scss'
})
export class UserItemComponent {
  
    constructor(private _AuthService : AuthService){};
  
    @Input() user !: User;
  
    removeUser(){
      console.log(" remove user ",this.user._id);
    }

}
