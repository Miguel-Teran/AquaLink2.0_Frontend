import * as L from 'leaflet';
import { CommonModule } from '@angular/common';
import { Component, OnInit, AfterViewInit, ChangeDetectorRef } from '@angular/core'; // Agregamos AfterViewInit
import { FormsModule } from '@angular/forms';
import { Reporte } from '../../Models/reporte';
import { ReporteService } from '../../services/reporteService';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';

// Los iconos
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
    MatSelectModule
  ],
  templateUrl: './reporte.html',
  styleUrls: ['./reporte.css']
})
export class reporte implements OnInit, AfterViewInit {
  private map: any; // Variable para el mapa

  reportes: Reporte[] = [];

  newReporte: Reporte = {
    rep_Id: 0,
    rep_Descripcion: '',
    rep_Fecha: new Date(),
    rep_Lat: 0,
    rep_Lon: 0,
    rep_IdUsu: 0,
  }

  constructor(private reporteService: ReporteService, private cd: ChangeDetectorRef) { }

  displayedColumns: string[] = ['Descripcion', 'Fecha', 'Latitud', 'Longitud', 'Usuario']
  isEditing = false;

  // --- LÓGICA DEL MAPA ---
  ngAfterViewInit(): void {
    this.initMap();
  }

  private initMap(): void {
    // Inicializar el mapa en coordenadas de ejemplo (puedes cambiarlas)
    this.map = L.map('map-aqualink').setView([19.4326, -99.1332], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    // Evento de clic: Captura coordenadas y las pone en el formulario
    this.map.on('click', (e: L.LeafletMouseEvent) => {
      this.newReporte.rep_Lat = e.latlng.lat;
      this.newReporte.rep_Lon = e.latlng.lng;
      
      // Limpiar marcadores anteriores y poner uno nuevo
      this.map.eachLayer((layer: any) => {
        if (layer instanceof L.Marker) this.map.removeLayer(layer);
      });
      L.marker([e.latlng.lat, e.latlng.lng]).addTo(this.map);
      
      this.cd.detectChanges(); // Forzar a Angular a ver el cambio en los inputs
    });

    // Ajustar tamaño por si el layout flex tardó en renderizar
    setTimeout(() => {
      this.map.invalidateSize();
    }, 500);
  }

  // --- TUS FUNCIONES ORIGINALES ---
  ngOnInit(): void {
    this.ObtenerTodo();
  }

  reserForm() {
    this.newReporte = { rep_Id: 0, rep_Descripcion: '', rep_Fecha: new Date(), rep_Lat: 0, rep_Lon: 0, rep_IdUsu: 0 }
    this.isEditing = false;
    this.ObtenerTodo();
  }

  guardarReporte() {
    if (this.isEditing) {
      this.reporteService.ActualizarReporte(this.newReporte)
        .subscribe(() => {
          this.reserForm();
        });
    }
  }

  ObtenerTodo() {
    this.reporteService.ObtenerTodo()
      .subscribe(data => {
        this.reportes = data;
        this.cd.detectChanges();
      });
  }

  InsertarReporte() {
    this.reporteService.InsetarReporte(this.newReporte)
      .subscribe(() => {
        this.ObtenerTodo();
        this.reserForm();
      });
  }

  DeleteReporte(id: number) {
    this.reporteService.DeleteReporte(id)
      .subscribe(() => this.ObtenerTodo());
  }
}