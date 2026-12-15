import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  imports: [MatInputModule, MatButtonModule, ReactiveFormsModule,MatFormFieldModule],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class Register {
  formbuilder = inject(FormBuilder);
  registerForm = this.formbuilder.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.minLength(5)]],
  });
  authService=inject(Auth);
  router=inject(Router);
  register(){
    let value=this.registerForm.value;
    this.authService.register(value.name!,value.email!,value.password!).subscribe((result=>{
      alert("User registered");
      this.router.navigateByUrl('/login');
    }))
  }
}
