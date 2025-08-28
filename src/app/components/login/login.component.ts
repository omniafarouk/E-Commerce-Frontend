import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  constructor(private router: Router, private _AuthService: AuthService) {}

  login = new FormGroup({
    email: new FormControl('', [Validators.email, Validators.required]),
    password: new FormControl('', [Validators.required]),
    role: new FormControl("regUser", [Validators.required])
  });

  sendData() {
    if (this.login.valid) {
      this._AuthService.login(this.login.value).subscribe({
        next: (res) => {
          console.log(res);
          const token = res.token;
          const user = res.user;

          if (token && user) {
            localStorage.setItem('token', token);
            this._AuthService.setUser(user);
            if(user.role == "admin"){
              this.router.navigate(['/dashboard']);
            }
            else{
              this.router.navigate(['/home']);
            }
          }
        },
        error: (err) => {
          console.log(err);
        }
      });
    }
  }
}
