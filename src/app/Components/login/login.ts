import { Router } from '@angular/router';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../../services/usuario';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    RouterLink
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class login {
  credenciales = {
    Usu_Correo: '',
    Usu_Password: ''
  }

  constructor (private router: Router, private usuarioService: UsuarioService){}

  onLogin() {
    console.log('Intentando login con:', this.credenciales);
    this.usuarioService.login(this.credenciales as any).subscribe({
      next: (res: any) => {
        console.log('Respuesta completa del servidor:', res);
        if (res && res.Usu_Id) {
          localStorage.setItem('usu_id', res.Usu_Id.toString());
        
          localStorage.setItem('usu_nombre', res.Usu_Nombre);

          localStorage.setItem('usu_rol', res.Usu_IdRol.toString());
          console.log('Login exitoso para:', res.Usu_Nombre);
          this.router.navigate(['/menu']);
        } else {
          console.error('Login exitoso pero sin ID de usuario en la respuesta');
        }
      },
      error: (err) => {
        console.error('Detalle del error de red/servidor:', err);
        alert('Usuario o contraseña incorrecta');
      }
    });
  }

  registro(){
    this.router.navigate(['/registro'])
  }
}
