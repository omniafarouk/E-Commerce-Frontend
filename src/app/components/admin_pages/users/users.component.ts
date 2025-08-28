import { Component } from '@angular/core';
import { AuthService } from '../../../Services/auth.service';
import { User } from '../../../core/interfaces/user';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent {

  constructor(private _AuthService : AuthService){}

  Users : User[] = [];

  getUsers(){
     this._AuthService.getUsers().subscribe({
      next :(res)=>{
          console.log(res);
          this.Users = res.users;
      },
      error:(err) =>{
          console.error(err);
      }
    });
  }
  ngOnInit(): void {
    this.getUsers();
  };

}