import { routes } from '../../app.routes';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../../services/usuario';
import { Router, RouterLink } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-registro',
  imports: [
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    CommonModule,
    MatIconModule,
    RouterLink
  ],
  templateUrl: './registro.html',
  styleUrls: ['./registro.css']
})
export class registro {
  
  nuevoUsuario = {
    Usu_Id: 300,
    Usu_Nombre: '',
    Usu_Correo: '',    
    Usu_Password: ''
  };

  constructor(
    private usuarioService: UsuarioService, 
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  onRegistrar() {
    if (!this.nuevoUsuario.Usu_Nombre || !this.nuevoUsuario.Usu_Correo || !this.nuevoUsuario.Usu_Password) {
      this.snackBar.open('Por favor, llena todos los campos obligatorios', 'Cerrar', { duration: 3000 });
      return;
    }

    this.usuarioService.registrar(this.nuevoUsuario).subscribe({
      next: (res: any) => {
        if (res === 1) { 
          this.snackBar.open('¡Bienvenido a AquaLink! Cuenta creada.', 'Cerrar', { duration: 3000 });
          this.router.navigate(['/login']);
        } else {
          this.snackBar.open('Este correo ya está registrado.', 'Cerrar', { duration: 3000 });
        }
      },
      error: (err) => {
        console.error("Error en servidor:", err);
        this.snackBar.open('Error al conectar con la API', 'Cerrar', { duration: 3000 });
      }
    });
  }
}
