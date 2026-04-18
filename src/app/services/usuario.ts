import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Usuario } from '../Models/usuario';
import { Observable } from 'rxjs';
import { usuario } from '../Components/usuario/usuario';

@Injectable({
  providedIn: 'root',
})

export class UsuarioService {
  private apiUrl ='https://localhost:7160/api/Usuario';

  constructor (private http:HttpClient) {}

  ObtenerTodo(): Observable<Usuario[]>{
    return this.http.get<Usuario[]>(this.apiUrl);
  }

  ObtenerUsuarioPorId(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.apiUrl}/${id}`);
  }

  InsetarUsuario(usuario: Usuario): Observable<Usuario>{
    return this.http.post<Usuario>(this.apiUrl, usuario);
  }

  deleteUsuario(id: number): Observable<any>{
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  actualizarUsuario(usuario:Usuario): Observable <Usuario>{
    return this.http.put<Usuario>(this.apiUrl, usuario);
  }

  registrar(usuario: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/Registrar`, usuario);
  }

  login(credenciales: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.apiUrl}/login`, credenciales);
  }
}
