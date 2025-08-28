import { Component } from '@angular/core';
import { UserService } from '../../../Services/user.service';
import { User } from '../../../core/interfaces/user';
import { AuthService } from '../../../Services/auth.service';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [],
  templateUrl: './account.component.html',
  styleUrl: './account.component.scss'
})
export class AccountComponent {
  constructor(private _AuthService : AuthService){}

  user !: User | undefined;

  ngOnInit(): void{
        this.user = this._AuthService.getUser();
  }

}
