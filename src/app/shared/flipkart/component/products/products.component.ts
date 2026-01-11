import { Component, Input, OnInit } from '@angular/core';
import { IAmazonProduct } from 'src/app/shared/models/products';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
    @Input() prod !: IAmazonProduct
  constructor() { }

  ngOnInit(): void {
  }

onSelect(){

}
}
