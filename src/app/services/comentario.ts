import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { comentario } from '../Components/comentario/comentario';

@Injectable({
  providedIn: 'root',
})
export class ComentarioService {
  private apiUrl = 'https://localhost:7160/api/Comentario';

  constructor (private http:HttpClient) {}

  ObtenerTodo() {
    return this.http.get<comentario[]>(this.apiUrl);
  }
  
  InsertarComentario(comentario: comentario){
    return this.http.post<comentario>(this.apiUrl, comentario);
  }

  DeleteComentario(id: number){
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  Actualizarcomentario(comentario: comentario){
    return this.http.put<comentario>(this.apiUrl, comentario);
  }
}
