import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../Services/auth.service';

@Component({
  selector: 'app-add-admin',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './add-admin.component.html',
  styleUrl: './add-admin.component.scss'
})
export class AddAdminComponent {
  constructor(private router:Router, private _AuthService:AuthService){}

  newAdmin = new FormGroup({
    email: new FormControl('', [Validators.email, Validators.required]),
    name: new FormControl('', [Validators.required]),
    phone: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required]),
    confirmPassword: new FormControl('', [Validators.required]),
    role : new FormControl("admin")
  })

  
  addAdmin(){
    if(this.newAdmin.valid){
      console.log(this.newAdmin);
      if(this.newAdmin.value.password != this.newAdmin.value.confirmPassword){
            alert('Password Not Matched');
            return;
      }
      // Remove confirmPassword before sending
      delete this.newAdmin.value.confirmPassword;

      console.log(this.newAdmin.value);
      
      this._AuthService.addAdmin(this.newAdmin.value).subscribe({
      next:(res)=>{
        console.log(res);
  
      },
      error:(err)=>{
        console.log(err);
        
      }
      });
    }
    
    /*
    // can use this as a validation function in form group and check using @If in html.component
    // can also make as guard (better and better)
    function passwordMatchValidator(form: FormGroup) {
      const password = form.get('password')?.value;
      const confirmPassword = form.get('confirmPassword')?.value;
      return password === confirmPassword ? null : { passwordMismatch: true };
    }
    */
  }
}