import { Routes } from '@angular/router';
import { Login } from './auth/component/login/login';
import { Dashboard } from './home/dashboard/dashboard';
import { authGuard } from './auth/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'home', component: Dashboard, canActivate: [authGuard] }
];
