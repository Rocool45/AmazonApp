import { NgModule } from "@angular/core";
import { NavbarComponent } from "./component/navbar/navbar.component";
import { MaterialModule } from "../material/material/material.module";
import { FormComponent } from './component/form/form.component';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { ProductsComponent } from './component/products/products.component';
import { RouterLinkWithHref, RouterOutlet, RouterLink, RouterLinkActive } from "@angular/router";
import { ProductDetialsComponent } from './component/product-detials/product-detials.component';
import { GirdListComponent } from './component/gird-list/gird-list.component';
import { CartComponent } from './component/cart/cart.component';

@NgModule({
    declarations:[
          NavbarComponent,
          FormComponent,
          DashboardComponent,
          ProductsComponent,
          ProductDetialsComponent,
          GirdListComponent,
          CartComponent,
    ],
    imports: [
    MaterialModule,
    RouterLinkWithHref,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
],
    exports:[DashboardComponent,NavbarComponent]
})
export class FlipKartModule {

}