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
    CommonModule, FormsModule, MatTableModule, MatButtonModule,
    MatInputModule, MatCardModule, MatFormFieldModule, MatIconModule,
    MatSelectModule, MatToolbarModule, RouterLink
  ],
  templateUrl: './reporte.html',
  styleUrls: ['./reporte.css']
})
export class reporte implements OnInit, AfterViewInit {
  private map!: L.Map;

  reportes = new MatTableDataSource<Reporte>([]);
  newReporte: Reporte = this.getEmptyReporte(); 
  displayedColumns: string[] = ['Descripcion', 'Fecha', 'Latitud', 'Longitud', 'Usuario', 'Acciones'];
  isEditing = false;

  constructor(private reporteService: ReporteService, private cd: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.ObtenerTodo();
  }

  ngAfterViewInit(): void {
    this.initMap();
  }

  private getEmptyReporte(): Reporte {
  const idUsu = Number(localStorage.getItem('usu_id')) || 0;
  return {
    Rep_Id: 0,
    Rep_Descripcion: '',
    Rep_Fecha: new Date().toISOString().split(`T`) as any, 
    Rep_Lat: 0,
    Rep_Lon: 0,
    Rep_IdUsu: idUsu
  };
}

  private initMap(): void {
    this.map = L.map('map-aqualink').setView([27.482, -109.930], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(this.map);

    this.map.on('click', (e: L.LeafletMouseEvent) => {
      this.newReporte.Rep_Lat = e.latlng.lat;
      this.newReporte.Rep_Lon = e.latlng.lng;
      this.limpiarMarcadoresTemporales();
      L.marker([e.latlng.lat, e.latlng.lng]).addTo(this.map);
      this.cd.detectChanges(); 
    });

    setTimeout(() => { this.map.invalidateSize(); }, 500);
  }

  private limpiarMarcadoresTemporales(): void {
    this.map.eachLayer((layer: any) => {
      if (layer instanceof L.Marker && !layer.getPopup()) {
        this.map.removeLayer(layer);
      }
    });
  }

  ObtenerTodo() {
    this.reporteService.ObtenerTodo().subscribe(res => {
      console.log("¿Qué tiene el primer reporte adentro?", res); 
    this.reportes.data = res;
      if (res.length > 0) {
      console.log("Estructura real del primer reporte:", Object.keys(res));
    }
      this.reportes.data = res;
      this.map.eachLayer(l => { if(l instanceof L.Marker) this.map.removeLayer(l); });

      res.forEach((rep: any) => {
        const lat = rep.Rep_Lat || rep.rep_Lat;
        const lon = rep.Rep_Lon || rep.rep_Lon;
        const desc = rep.Rep_Descripcion || rep.rep_Descripcion;

        if (lat && lon) {
          L.marker([lat, lon])
            .addTo(this.map)
            .bindPopup(`<b>Fuga:</b> ${desc}`);
        }
      });
      this.cd.detectChanges();
    });
  }

  prepararEdicion(element: any) {
    this.isEditing = true;
    this.newReporte = {
      Rep_Id: element.rep_Id || element.Rep_Id,
      Rep_Descripcion: element.rep_Descripcion || element.Rep_Descripcion,
      Rep_Lat: element.rep_Lat || element.Rep_Lat,
      Rep_Lon: element.rep_Lon || element.Rep_Lon,
      Rep_Fecha: element.rep_Fecha || element.Rep_Fecha,
      Rep_IdUsu: element.rep_IdUsu || element.Rep_IdUsu
    };
    this.map.setView([this.newReporte.Rep_Lat, this.newReporte.Rep_Lon], 15);
  }

  resetForm() {
    this.newReporte = this.getEmptyReporte();
    this.isEditing = false;
    this.limpiarMarcadoresTemporales();
    this.ObtenerTodo();
  }

  guardarReporte() {
    if (!this.newReporte.Rep_Descripcion.trim()) {
    alert("Por favor, escribe una descripción de la fuga.");
    return;
  }

  if (this.newReporte.Rep_Lat === 0 || this.newReporte.Rep_Lon === 0) {
    alert("Debes seleccionar una ubicación en el mapa.");
    return;
  }
  const fechaHoy = new Date().toISOString().substring(0, 10);

  const reporteFinal = {
    Rep_Id: this.isEditing ? this.newReporte.Rep_Id : 0,
    Rep_Descripcion: this.newReporte.Rep_Descripcion,
    Rep_Lat: this.newReporte.Rep_Lat,
    Rep_Lon: this.newReporte.Rep_Lon,
    Rep_IdUsu: this.newReporte.Rep_IdUsu,
    Rep_Fecha: fechaHoy 
  };

  console.log("Objeto que sale hacia el servidor:", reporteFinal);

  if (this.isEditing) {
    this.reporteService.ActualizarReporte(reporteFinal.Rep_Id, reporteFinal as any).subscribe({
      next: () => this.resetForm(),
      error: (err) => console.error('Error al actualizar:', err)
    });
  } else {
    this.reporteService.InsertarReporte(reporteFinal as any).subscribe({
      next: () => {
        console.log('Reporte guardado con éxito');
        this.resetForm();
      },
      error: (err) => {
        console.log("Cuerpo del error del servidor:", err.error);
      }
    });
  }
}

Actualizar(reporte: any) {
  this.reporteService.ActualizarReporte(reporte.Rep_Id, reporte).subscribe({
    next: () => {
      this.resetForm();
      console.log('Actualizado correctamente');
    },
    error: (err) => console.error('Error al actualizar', err)
  });
}

  InsertarReporte(reporte: any) {
  const datosParaEnviar = {
    ...reporte,
    Rep_Fecha: reporte.Rep_Fecha 
    ? new Date(reporte.Rep_Fecha).toISOString().split(`T`) 
    : new Date().toISOString().split(`T`) 
  };

  console.log("Objeto real a enviar:", datosParaEnviar);

  this.reporteService.InsertarReporte(datosParaEnviar).subscribe({
    next: (res: any) => {
      console.log('Reporte guardado con éxito');
      this.resetForm();
    },
    error: (err) => {
      console.error('Detalle de validación:', err.error.errors);
      alert('Error de validación. Revisa la consola.');
    }
  });
}

eliminarReporte(element: any) {
  const id = element.Rep_Id || element.rep_Id;
  
  console.log("ID numérico que se enviará:", id);

  if (!id) {
    console.error("No se pudo encontrar el ID en el objeto:", element);
    return;
  }

  if (confirm(`¿Deseas eliminar el reporte #${id}?`)) {
    this.reporteService.DeleteReporte(id).subscribe({
      next: () => {
        console.log('¡Eliminado con éxito!');
        this.ObtenerTodo(); 
      },
      error: (err) => console.error('Error al eliminar:', err)
    });
  }
}

aplicarFiltro(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.reportes.filter = filterValue.trim().toLowerCase();
  }
}