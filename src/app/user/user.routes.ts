import { Routes } from "@angular/router";
import { UserLayoutComponent } from "./layouts/user-layout-component/user-layout-component";
import { UsersPageComponent } from "./pages/users-page-component/users-page-component";
import { UserReportPageComponent } from "./pages/user-report-page/user-report-page.component";


export const userRoutes: Routes = [

    { 
        path: '',
        component: UserLayoutComponent,
        children: [
            {
                path: '',
                component: UsersPageComponent
            },
            {
                path: ':id',
                component: UserReportPageComponent
            }
        ]

    }

]

export default userRoutes;
