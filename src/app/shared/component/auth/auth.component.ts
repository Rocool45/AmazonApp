import { Component, OnInit, ViewChild } from '@angular/core';
import { AuthService } from '../../service/auth.service';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {
    alreaduhaveaccount :boolean =false;
    @ViewChild("loginForm") loginForm !: NgForm
    @ViewChild("Signupform") Signupform !: NgForm
  constructor(
    private _authService : AuthService,
    private Router : Router
  ) { }

  ngOnInit(): void {
  }

  Onlogin(){
    let obj = this.loginForm.value

    this._authService.login(obj)
    .subscribe({
      next:res=>{
        
        this._authService.$name.next(res.user.firstName)
        this._authService.setToken(res.user.token)
        console.log(res.user.token);
        this.Router.navigate(["/products"])
      }
    })
  }

}
