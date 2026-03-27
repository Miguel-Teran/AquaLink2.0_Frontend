import { Routes } from '@angular/router';
import { login } from './Components/login/login';
import { reporte } from './Components/reporte/reporte';


export const routes: Routes = [
  { path: '', redirectTo:'login', pathMatch:'full'},
  { path:'login', component: login},
  { path: 'reportes', component: reporte },
  {path:'**', redirectTo:'login'}
];