import { NgModule } from "@angular/core";
import { NavbarComponent } from "./component/navbar/navbar.component";
import { MaterialModule } from "../material/material/material.module";
import { FormComponent } from './component/form/form.component';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { ProductsComponent } from './component/products/products.component';
import { RouterLinkWithHref, RouterOutlet, RouterLink } from "@angular/router";
import { ProductDetialsComponent } from './component/product-detials/product-detials.component';

@NgModule({
    declarations:[
          NavbarComponent,
          FormComponent,
          DashboardComponent,
          ProductsComponent,
          ProductDetialsComponent,
    ],
    imports: [
    MaterialModule,
    RouterLinkWithHref,
    RouterOutlet,
    RouterLink
],
    exports:[DashboardComponent]
})
export class FlipKartModule {

}