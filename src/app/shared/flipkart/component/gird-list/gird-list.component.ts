import { Component, Input, OnInit } from '@angular/core';
import { IAmazonProduct } from 'src/app/shared/models/products';

@Component({
  selector: 'app-gird-list',
  templateUrl: './gird-list.component.html',
  styleUrls: ['./gird-list.component.scss']
})
export class GirdListComponent implements OnInit {
    @Input() prodInfo !: Array<IAmazonProduct>
  constructor() { }

  ngOnInit(): void {
  }

}
