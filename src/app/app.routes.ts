import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadChildren: () => import('../app/views/views.route').then((mod) => mod.VIEW_ROUTES)
    }
];
