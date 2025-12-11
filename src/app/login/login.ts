import { Component } from '@angular/core';
import { DataService } from '../data-service';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private _DataService:DataService,private _Router:Router){
  
  }

  loginForm=new FormGroup({
    username:new FormControl(),
    password:new FormControl()
  })
  SubmitData(){
    // alert("tmam ya user")
    console.log(this.loginForm.value);
this._DataService.userLogin(this.loginForm.value).subscribe((data)=>{
 console.log(data)
 if(data.error==undefined){
  this._Router.navigate(['/home']);
  this._DataService.islogined.next(true);
 }
})
  }
}

