import { Router } from '@angular/router';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../../services/usuario';

@Component({
  selector: 'app-login',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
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

  onLogin() 
  {
    if (!this.credenciales.Usu_Correo || !this.credenciales.Usu_Password) {
      alert('Por favor, llena ambos campos');
      return;
    }

    this.usuarioService.login(this.credenciales as any).subscribe({
      next: (res:any) => 
        {
          console.log('Usuario validado correctamente');
      
          localStorage.setItem('nombreUsuario', res.Usu_Nombre || '');
      
          this.router.navigate(['/reportes']);
        },
        error: (err) => {
          console.error('Error en login:', err);
          alert('Error: Usuario o contraseña incorrecta');
        }
      });
    }
}
