import { Routes } from '@angular/router';
import { MainPage } from './pages/main/main.component';
import { RegisterPage } from './pages/auth/register/register.component';
import { LoginPage } from './pages/auth/login/login.component';
import { ForgotPasswordPage } from './pages/auth/forgot-password/forgot-password.component';
import { ConfirmEmailPage } from './pages/auth/confirm-email/confirm-email.component';
import { ProfileMainPage } from './pages/profile/main/main.component';
import { LoginConfirmPage } from './pages/auth/login-confirm/login-confirm.component';
import { NotFoundPage } from './pages/not-found/not-found.component';
import { PayoutComponent } from './components/pages/profile/payout/payout.component';
import { SettingsMainComponent } from './components/pages/profile/settings/settings-main/settings-main.component';

export const routes: Routes = [

    { path: '', component: MainPage },

    // auth
    { path: 'register', component: RegisterPage },
    { path: 'email-confirm', component: ConfirmEmailPage },
    { path: 'login', component: LoginPage },
    { path: 'forgot-password', component: ForgotPasswordPage },
    { path: 'login-confirm', component: LoginConfirmPage },

    // profile
    { path: 'profile/main', component: ProfileMainPage },
    { path: 'profile/payout', component: ProfileMainPage },
    { path: 'profile/settings', component: ProfileMainPage },

    // settings
    { path: 'profile/settings/payout', component: ProfileMainPage },
    { path: 'profile/settings/security', component: ProfileMainPage },
    { path: 'profile/settings/notifications', component: ProfileMainPage },
    { path: 'profile/settings/api', component: ProfileMainPage },

    // page is not found
    { path: '**', component: NotFoundPage }

];
