import { routes } from '../../app.routes';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../../services/usuario';
import { Route } from '@angular/router';

@Component({
  selector: 'app-registro',
  imports: [
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    CommonModule,
  ],
  templateUrl: './registro.html',
  styleUrls: ['./registro.css']
})
export class registro {
  
  // Objeto para vincular con el formulario
  nuevoUsuario = {
    Nombre: '',
    Email: '',
    Password: ''
  };

  onRegistro() {
    console.log('Datos enviados:', this.nuevoUsuario);
    // Aquí llamarías a tu servicio: this.authService.registrar(this.nuevoUsuario)...
  }
}