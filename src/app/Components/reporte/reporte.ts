import * as L from 'leaflet';
import { CommonModule } from '@angular/common';
import { Component, OnInit, AfterViewInit, ChangeDetectorRef } from '@angular/core'; 
import { FormsModule } from '@angular/forms';
import { Reporte } from '../../Models/reporte';
import { ReporteService } from '../../services/reporteService';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink } from "@angular/router";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

@Component({
  selector: 'app-reporte', 
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatInputModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatSelectModule,
    MatToolbarModule,
    RouterLink
  ],
  templateUrl: './reporte.html',
  styleUrls: ['./reporte.css']
})

export class reporte implements OnInit, AfterViewInit {
  private map: any;

  reportes = new MatTableDataSource<Reporte>([]);

  newReporte: Reporte = {
    rep_Id: 0,
    rep_Descripcion: '',
    rep_Fecha: new Date().toISOString().split('T')[0] as any,
    rep_Lat: 0,
    rep_Lon: 0,
    rep_IdUsu: 0,
  }

  displayedColumns: string[] = ['Descripcion', 'Fecha', 'Latitud', 'Longitud', 'Usuario', 'Acciones'];
  isEditing = false;

  constructor(private reporteService: ReporteService, private cd: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.ObtenerTodo();
    this.AsignarUsuario();
  }

  ngAfterViewInit(): void {
    this.initMap();
  }

  private initMap(): void {
    this.map = L.map('map-aqualink').setView([27.367, -109.933], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    this.map.on('click', (e: L.LeafletMouseEvent) => {
      this.newReporte.rep_Lat = e.latlng.lat;
      this.newReporte.rep_Lon = e.latlng.lng;
      
      this.map.eachLayer((layer: any) => {
        if (layer instanceof L.Marker) this.map.removeLayer(layer);
      });
      L.marker([e.latlng.lat, e.latlng.lng]).addTo(this.map);
      
      this.cd.detectChanges(); 
    });

    setTimeout(() => { this.map.invalidateSize(); }, 500);
  }

  ObtenerTodo() {
    this.reporteService.ObtenerTodo().subscribe(res => {
      this.reportes.data = res; // Asignamos los datos al DataSource
      res.forEach(rep => {
        L.marker([rep.rep_Lat, rep.rep_Lon])
        .addTo(this.map)
        .bindPopup(`<b>Fuga:</b> ${rep.rep_Descripcion}`);
      });
      this.cd.detectChanges();
    });
  }

  AsignarUsuario() {
    const idGuardar = localStorage.getItem('usu_id');
    if (idGuardar){
      this.newReporte.rep_IdUsu = Number(idGuardar);
    } else {
      console.warn("Usuario no creado")
    }
  }

  prepararEdicion(element: any) {
  this.isEditing = true;
  
  // 1. Buscamos el ID en todas sus posibles formas (camelCase o PascalCase)
  const idReal = element.rep_Id || element.Rep_Id || element.rep_id || element.Rep_id; 

  console.log('ID real capturado:', idReal); // Debería salir un número, NO undefined

  this.newReporte = {
    ...element,
    rep_Id: idReal // Forzamos que nuestro modelo tenga el ID correcto
  };

  // 2. Mover el mapa a la ubicación (usando la misma lógica de búsqueda de nombres)
  const lat = element.rep_Lat || element.Rep_Lat || 0;
  const lon = element.rep_Lon || element.Rep_Lon || 0;
  
  this.map.setView([lat, lon], 15);
  
  // Limpiar y poner marcador
  this.map.eachLayer((layer: any) => {
    if (layer instanceof L.Marker) this.map.removeLayer(layer);
  });
  L.marker([lat, lon]).addTo(this.map);
}

  reserForm() {
    this.newReporte = { 
      rep_Id: 0, 
      rep_Descripcion: '', 
      rep_Fecha: new Date().toISOString().split('T') as any,
      rep_Lat: 0, 
      rep_Lon: 0, 
      rep_IdUsu: 0
      };
      this.isEditing = false;

      this.map.eachLayer((layer: any) => {
        if (layer instanceof L.Marker) {
          this.map.removeLayer(layer);
        }
      });
      this.ObtenerTodo();
    }

  guardarReporte() {
  // 1. Validación de ubicación
  if (this.newReporte.rep_Lat === 0 || this.newReporte.rep_Lon === 0) {
    alert('Seleccione una ubicación');
    return;
  }

  if (this.isEditing) {
    this.Actualizar(this.newReporte.rep_Id)
  } else {
    this.InsertarReporte()
  }
}

  Actualizar(id: number) {
    console.log(id)

       this.reporteService.ActualizarReporte(this.newReporte).subscribe({
      next: () => {
        this.reserForm();
        console.log('Actualizado correctamente');
      },
      error: (err) => console.log('Error al actualizar', err)
    });
  }
  
  InsertarReporte() {
    this.reporteService.InsertarReporte(this.newReporte).subscribe({
      next: (res) => {
        console.log('Reporte guardado:', res);
        this.ObtenerTodo(); 
        this.reserForm();  
      },
      error: (err) => {
        console.error('Error al guardar:', err);
        alert('Hubo un error al guardar el reporte');
      }
    });
  }

  eliminarReporte(id: number) {

    if ( id == 0){
      console.error('Id del reporte no existente')
      return;
    }

    if (confirm('¿Deseas eliminar este reporte de AquaLink?')) {
      this.reporteService.DeleteReporte(id).subscribe({
        next:() => {
        this.ObtenerTodo();
        console.log('Reporte eliminado')
      },
      error:(err) => console.error('Error al eliminar', err)
    });
    }
  }

  aplicarFiltro(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.reportes.filter = filterValue.trim().toLowerCase();
  }
}