import { Component, OnInit, ViewChild } from '@angular/core';
import { AuthService } from '../../service/auth.service';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { SnackbarService } from '../../flipkart/service/snackbar.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {
    alreaduhaveaccount :boolean =false;
    @ViewChild("loginForm") loginForm !: NgForm
    @ViewChild("Signupform") Signupform !: NgForm
    show : boolean = false
  constructor(
    private _authService : AuthService,
    private Router : Router,
    private _snackbarservice : SnackbarService
  ) { }

  ngOnInit(): void {
  }
    txt = 'password'
  Onlogin(){
    let obj = this.loginForm.value

    this._authService.login(obj)
    .subscribe({
      next:res=>{
        if(res.success){
          this._snackbarservice.opensnackbar("Login successfully!!!")
        }
        this._authService.$signin.next(true)
        localStorage.setItem('fname', res.user.firstName)
        localStorage.setItem('lname', res.user.lastName)
        this._authService.setToken(res.user.token)
        this.Router.navigate([""])
      },
      error:err=>{
           this._snackbarservice.opensnackbar(err.error.message)
      }
    })
  }

  onSignup(){
    if(this.Signupform.valid){
      let obj= this.Signupform.value

      this._authService.signup(obj)
      .subscribe({
        next:res=>{
          console.log(res);
          // this._snackbarservice.opensnackbar()
          this.alreaduhaveaccount =false
        },
        error:err=>{
        this._snackbarservice.opensnackbar(err.error.message)
        }
      })
    }
  }

  visible(){
    this.show = true
    this.txt = 'text'
  }

  visibleOff(){
    this.show = false
    this.txt = 'password'
  }

}
