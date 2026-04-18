import { Component, OnInit } from "@angular/core";
import { Router} from "@angular/router";
import { MatCardModule } from "@angular/material/card";
import { MatIconModule } from "@angular/material/icon";
import { CommonModule } from "@angular/common";

@Component ({
  selector: 'app-menu',
  standalone: true,
  imports:[
    CommonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})

export class menu implements OnInit {
  nombreUsuario: string = '';
  idRol: number=0;

  constructor(private router: Router) {}

  ngOnInit() {
    this.nombreUsuario = localStorage.getItem('usu_nombre') || 'Usuario';

    const rol = localStorage.getItem('usu_rol');
  this.idRol = rol ? parseInt(rol) : 0;
  }

  navegar(ruta: string) {
    this.router.navigate([ruta]);
  }

  logout() {
    localStorage.clear(); 
    this.router.navigate(['/login']);
  }
}