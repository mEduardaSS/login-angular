import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Perfil } from './pages/perfil/perfil';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'perfil/:email', component: Perfil },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];