import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AuthComponent } from "./shared/component/auth/auth.component";
import { PageNotFoundComponent } from "./shared/component/page-not-found/page-not-found.component";
import { DashboardComponent } from "./shared/flipkart/component/dashboard/dashboard.component";
import { ProductDetialsComponent } from "./shared/flipkart/component/product-detials/product-detials.component";

const AppRoute : Routes=[
    {
        path:'auth',
        component:AuthComponent
    },
      {
        path:'',
        component:DashboardComponent,
    },
    {
        path:':id',
        component:ProductDetialsComponent,
    },
 
    {
        path:"page-not-found",
        component:PageNotFoundComponent
    },
    // {
    //     path:'**',
    //     redirectTo:"page-not-found"
    // }
]

@NgModule({
    imports:[RouterModule.forRoot(AppRoute)],
    exports:[]
})
export class AppRoutingModule{

}