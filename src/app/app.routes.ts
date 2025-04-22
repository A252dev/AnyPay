import { Routes } from '@angular/router';
import { MainPage } from './pages/main/main.component';
import { RegisterPage } from './pages/register/register.component';
import { LoginPage } from './pages/login/login.component';
import { ForgotPasswordPage } from './pages/forgot-password/forgot-password.component';
import { ConfirmEmailPage } from './pages/confirm-email/confirm-email.component';

export const routes: Routes = [

    { path: '', component: MainPage },
    { path: 'register', component: RegisterPage },
    { path: 'email-confirm', component: ConfirmEmailPage },
    { path: 'login', component: LoginPage },
    { path: 'forgot-password', component: ForgotPasswordPage }

];
