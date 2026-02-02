import { Routes } from "@angular/router";
import { RateLayoutComponent } from "./layouts/rate-layout/rate-layout.component";
import { RatesPageComponent } from "./pages/rates-page/rates-page.component";

export const rateRoutes: Routes = [

    { 
        path: '',
        component: RateLayoutComponent,
        children: [
            {
                path: '',
                component: RatesPageComponent
            }
        ]

    }

]

export default rateRoutes;
