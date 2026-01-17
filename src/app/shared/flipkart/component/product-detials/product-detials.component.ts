import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../service/products.service';
import { IAmazonProduct } from 'src/app/shared/models/products';

@Component({
  selector: 'app-product-detials',
  templateUrl: './product-detials.component.html',
  styleUrls: ['./product-detials.component.scss']
})
export class ProductDetialsComponent implements OnInit {
  prodObj !: IAmazonProduct
  constructor(
    private Activtedroute : ActivatedRoute,
    private _productService : ProductsService
  ) { }

  ngOnInit(): void {
    this.Activtedroute.paramMap.subscribe(param=>{
      let id = param.get("id")
      if(id){
        this._productService.Product(id)
        .subscribe({
          next:res=>{
            this.prodObj = res
            console.log(res);
          },
          error:err=>{
            console.log(err.error.message);
          }
        })
      }
    })
  }

}
