import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  registerForm=new FormGroup({
    fname: new FormControl(),
    lname: new FormControl(),
    age: new FormControl(),
    email: new FormControl(),
    password: new FormControl(),
    
  })

  SubmitData(){
    console.log(this.registerForm.value)
  }
}
