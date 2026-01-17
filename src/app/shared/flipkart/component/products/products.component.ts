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
    console.log(this.prod);
    
  }
  isFavourite: boolean = false;

  onSelect() {
    // card click (navigation handled by routerLink)
  }

  toggleFavourite(event: Event) {
    event.stopPropagation(); // prevent routerLink
    this.isFavourite = !this.isFavourite;
  }

  viewProduct(event: Event) {
    event.stopPropagation();
    console.log('View product:', this.prod._id);
    // you can route to modal or details page
  }

  addToCart(event: Event) {
    event.stopPropagation();
    console.log('Added to cart:', this.prod);
  }

}
