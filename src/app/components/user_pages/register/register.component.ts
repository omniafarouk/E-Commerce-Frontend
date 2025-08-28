import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../Services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  constructor(private router:Router, private _AuthService:AuthService){}

  register = new FormGroup({
    email: new FormControl('', [Validators.email, Validators.required]),
    name: new FormControl('', [Validators.required]),
    phone: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required]),
    confirmPassword: new FormControl('', [Validators.required]),
    role : new FormControl("regUser")
  })

  
  sendData(){
    if(this.register.valid){
      console.log(this.register);
      if(this.register.value.password != this.register.value.confirmPassword){
            alert('Password Not Matched');
            return;
      }
      // Remove confirmPassword before sending
      delete this.register.value.confirmPassword;

      console.log(this.register.value);
      
      this._AuthService.signUp(this.register.value).subscribe({
      next:(res)=>{
        console.log(res);
        this.router.navigate(['/login']);
  
      },
      error:(err)=>{
        console.log(err);
        
      }
      });
    }
    
    /*
    // can use this as a validation function in form group and check using @If in html.component
    function passwordMatchValidator(form: FormGroup) {
      const password = form.get('password')?.value;
      const confirmPassword = form.get('confirmPassword')?.value;
      return password === confirmPassword ? null : { passwordMismatch: true };
    }
    */
  }
}