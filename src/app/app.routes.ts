import { Routes } from '@angular/router';
import { LoginPageComponent } from './views/login-page/login-page.component';
import { RegisterPageComponent } from './views/register-page/register-page.component';
import { OtpPageComponent } from './views/otp-page/otp-page.component';

export const routes: Routes = [
    {
        path: 'login',
        component: LoginPageComponent
    },
    {
        path: 'register',
        component: RegisterPageComponent
    },
    {
        path: 'otp-verification',
        component: OtpPageComponent
    },
    {
        path: '',
        loadChildren: () => import('../app/views/views.route').then((mod) => mod.VIEW_ROUTES)
    }
];
