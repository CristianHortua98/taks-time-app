import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'users',
        loadChildren: () => import('./user/user.routes'),
    },
    {
        path: 'rates',
        loadChildren: () => import('./rate/rate.routes'),
    },
    {
        path: 'projects',
        loadChildren: () => import('./project/project.routes'),
    },
    {
        path: '',
        redirectTo: 'users',
        pathMatch: 'full'
    }
];
