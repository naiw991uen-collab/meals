import { Component } from '@angular/core';
import { DataService } from '../data-service';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive,CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
    login=false;
constructor(private _Datasrvice:DataService, private _Router:Router){
  this._Datasrvice.islogined.subscribe((x)=>{
this.login=x;
  })
}
logout(){
  this._Datasrvice.islogined.next(false);
  this._Router.navigate(['/login']);
}
}
