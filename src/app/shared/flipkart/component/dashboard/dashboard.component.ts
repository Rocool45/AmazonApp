import { Component, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';
import { ProductsService } from '../../service/products.service';
import { IAmazonProduct } from 'src/app/shared/models/products';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
    ProductArr : Array<IAmazonProduct> =[];
    grid :boolean= false 
  constructor(
    private _productSerivce : ProductsService
  ) { }

  ngOnInit(): void {
   this.getProducts()
  }

  getProducts(){
     this._productSerivce.fetchallProducts()
    .subscribe({
      next:res=>{
       this.ProductArr = res
       console.log(res);
      
      },
      error:err=>{
        console.log(err.error);
      }
    })
  }

 

customOptions = {
  loop: true,
  autoplay: true,
  autoplayTimeout: 2000,
  autoplayHoverPause: true,
  dots: false,
  nav: false,
  navText: ['‹', '›'],
  smartSpeed: 900,
  responsive: {
    0: { items: 1 },
    768: { items: 1 },
    1200: { items: 1 }
  }
};

};


