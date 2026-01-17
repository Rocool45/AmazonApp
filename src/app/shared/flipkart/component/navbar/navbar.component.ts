import { Component, OnChanges, OnInit } from '@angular/core';
import { ProductsService } from '../../service/products.service';
import { AuthService } from 'src/app/shared/service/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements OnInit {
  isOpen: boolean = false;
  signin:boolean=false
  name!: string;
  isLogged : boolean = false
  constructor(private _authSerivce: AuthService,
              private _router : Router
  ) {}

  ngOnInit(): void {
    if(localStorage.getItem('fname') && localStorage.getItem('lname')){
      let fname = localStorage.getItem('fname')?.slice(0,1).toUpperCase()
      let lname = localStorage.getItem('lname')?.slice(0,1).toUpperCase()
      if(fname && lname){
        this.name = `${fname}${lname}`
      console.log(fname);
      }
      
    }
    this._authSerivce.$signin.subscribe(s=>{
      this.signin = s
    })
  
  }

  logined: string = localStorage.getItem('token')!;

  toggle() {
    this.isOpen = !this.isOpen;
  }

  onLogout(){
    localStorage.clear()
    this._router.navigate(['auth'])
  }
}
