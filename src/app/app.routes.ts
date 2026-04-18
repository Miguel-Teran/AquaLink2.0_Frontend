import { Routes } from '@angular/router';
import { login } from './Components/login/login';
import { registro } from './Components/registro/registro';
import { usuario } from './Components/usuario/usuario';
import { menu } from './Components/menu/menu';
import { reporte } from './Components/reporte/reporte';
import { comentario } from './Components/comentario/comentario';



export const routes: Routes = [
  { path: '', redirectTo:'login', pathMatch:'full'},
  { path:'login', component: login},
  { path:'registro', component: registro},
  { path:'usuario', component: usuario},
  { path: 'menu', component: menu},
  { path: 'reporte', component: reporte },
  { path: 'comentario', component: comentario},
  {path: 'registro', component: registro},
  { path:'', redirectTo:'login', pathMatch: 'full'}
];