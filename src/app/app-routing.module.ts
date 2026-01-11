import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AuthComponent } from "./shared/component/auth/auth.component";
import { PageNotFoundComponent } from "./shared/component/page-not-found/page-not-found.component";
import { DashboardComponent } from "./shared/flipkart/component/dashboard/dashboard.component";
import { ProductDetialsComponent } from "./shared/flipkart/component/product-detials/product-detials.component";

const AppRoute : Routes=[
    {
        path:'',
        component:AuthComponent
    },
      {
        path:'products',
        component:DashboardComponent,
        children:[
            {
        path:'products/:id',
        component:ProductDetialsComponent
    },
        ]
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