import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';

import { ILoginRequest, LoginType } from '../../models/auth.model';
import { AuthService } from '../../services/auth.service';
import { ServiceService } from '../../services/service.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    MatProgressBarModule,
    CommonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  loading = false;

  valuesForm: FormGroup = this.fb.group({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
    ]),
  });
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private route: ActivatedRoute,
    public services:ServiceService
  ) {
    if (localStorage.getItem('userToken')) this.router.navigateByUrl('/dashboard');
  }
  errors = [];
  login() {
    this.route.params.subscribe((param: any) => {
      let email = this.valuesForm.controls['email'].value;
      let password = this.valuesForm.controls['password'].value;
      let values: ILoginRequest = {
        username: email,
        password: password,
        type:'Admin'
      };
      this.authService.login(values).subscribe(
        (res: any) => {
          if (res?.result) {
            localStorage.setItem('userToken', res.token);
            
            this.router.navigateByUrl('/dashboard');
          }
        },
        (error) => {
          let message = '';
          switch (error.error) {
            case 'INVALID': {
              message = 'Invalid User';
              break;
            }
            case 'WRONG_PASSWORD': {
              message = 'Invalid Password';
              break;
            }
          }
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: message,
            showConfirmButton: true,
            confirmButtonColor: '#81C784'
          });
        }
      );
    });
  }
  logo!:string

  ngOnInit() {
    this.logo =  this.services.logo()
  }
}
