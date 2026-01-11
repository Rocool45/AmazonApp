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
    ProductArr : Array<IAmazonProduct> =[]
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

  
  images = [
    'https://picsum.photos/id/101/600/300',
    'https://picsum.photos/id/102/600/300',
    'https://picsum.photos/id/103/600/300'
  ];

  customOptions= {
    loop: true,
    margin: 10,
    nav: false,
    dots: false,
     autoHeight: false,
    autoplay: true,
    autoplayTimeout: 3000,
    responsive: {
      0: {
        items: 1
      },
      600: {
        items: 2
      },
      1000: {
        items: 3
      }
    }
  };



}
