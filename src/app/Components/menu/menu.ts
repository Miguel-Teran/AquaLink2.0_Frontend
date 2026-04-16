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

  constructor(private router: Router) {}

  ngOnInit() {
    // Recuperamos el nombre del localStorage
    this.nombreUsuario = localStorage.getItem('usu_nombre') || 'Usuario';
  }

  navegar(ruta: string) {
    this.router.navigate([ruta]);
  }

  logout() {
    localStorage.clear(); // Limpiamos ID y Nombre
    this.router.navigate(['/login']);
  }
}