import { Component, OnChanges, OnInit } from '@angular/core';
import { ProductsService } from '../../service/products.service';
import { AuthService } from 'src/app/shared/service/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements OnInit {
  isOpen: boolean = false;
  name!: string;
  constructor(private _authSerivce: AuthService) {}

  ngOnInit(): void {
    this._authSerivce.$name.subscribe({
      next: (res) => {
        if (res) {
          setTimeout(() => {
            console.log(res);
            this.name = res;
          }, 0);
        }
      },
    });
  }

  // if(this.logined){
  //   return
  // }

  logined: string = localStorage.getItem('token')!;

  toggle() {
    this.isOpen = !this.isOpen;
  }
}
