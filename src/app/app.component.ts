import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfirmPasswordValidator } from './confirm-password.validator';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  loginForm!: FormGroup;
  submitted: boolean = false;

  constructor(private fb:FormBuilder){
  this.loginForm = this.fb.group({
    fname: ['', Validators.required],
    password: ["",Validators.required],
    confirmPassword: ["",Validators.required]
  },
  {
    validator: ConfirmPasswordValidator("password", "confirmPassword")
  } );
  
  }

  onSubmit() {
    this.submitted = true;
  }
}
