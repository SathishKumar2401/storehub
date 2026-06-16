import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatError, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [MatFormFieldModule, MatInputModule, ReactiveFormsModule, MatButtonModule, MatCardModule, MatError, CommonModule],
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  fb = inject(FormBuilder);
  router = inject(Router);
  authService = inject(Auth);
  loginForm!: FormGroup;
  invalid!: boolean;
  constructor() {};
  ngOnInit() {
    this.loginForm = this.fb.group({
      email: ['',[Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    })
  }
  onSubmit() {
    const {email, password} = this.loginForm.value;
    const res = this.authService.login(email,password);
    if(res) {
      this.router.navigate(['/home']);
    } else {
      this.invalid = true;
    }
  }
  ngOnDestroy() {
    this.loginForm.reset();
  }
}
