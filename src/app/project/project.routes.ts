import { Routes } from "@angular/router";
import { ProjectLayoutComponent } from "./layouts/project-layout/project-layout.component";
import { ProjectsPageComponent } from "./pages/projects-page/projects-page.component";
import { ProjectDetailComponent } from "./pages/project-detail/project-detail.component";


export const projectRoutes: Routes = [

    { 
        path: '',
        component: ProjectLayoutComponent,
        children: [
            {
                path: '',
                component: ProjectsPageComponent
            },
            {
                path: ':id',
                component: ProjectDetailComponent
            }
        ]

    }

]

export default projectRoutes;
