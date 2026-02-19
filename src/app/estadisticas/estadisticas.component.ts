import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Estadisticas_equipos } from '../interfaces/estadisticas_equipos';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-estadisticas',
  standalone: true,
  template: `
    <div class="header-container">
      <header>
        <div class="logo">
          <a [routerLink]="['/home']">
            <img src="assets/img/LogoFutLab.png" alt="FutLab Logo">
          </a>
        </div>
        <h1 class="titulofutlab">
          <a [routerLink]="['/home']" style="text-decoration: none; color: white;">FutLab</a>
        </h1>
      </header>
    </div>

    <nav>
      <ul>
        <li><a [routerLink]="['/deportes']">Deportes</a></li>
        <li><a [routerLink]="['/productos']">Productos</a></li>
        <li><a [routerLink]="['/sobrenosotros']">Sobre Nosotros</a></li>
      </ul>
    </nav>

    <div class="contenedor-principal">
      <section class="estadisticas-section">
        <h2 *ngIf="nombreEquipo">Equipo: {{ nombreEquipo }}</h2>

        <button class="btn" *ngIf="esAdmin" (click)="toggleEdicion()">
          {{ modoEdicion ? 'Cancelar' : 'Modificar estadísticas' }}
        </button>

        <div class="estadisticas" *ngIf="estadisticas; else cargando">

          <div *ngIf="!modoEdicion">
            <p><strong>Victorias:</strong> {{ estadisticas.victorias }}</p>
            <p><strong>Derrotas:</strong> {{ estadisticas.derrotas }}</p>
            <p><strong>Empates:</strong> {{ estadisticas.empates }}</p>
            <p><strong>Total de Puntos:</strong> {{ estadisticas.total_puntos }}</p>
          </div>

          <div *ngIf="esAdmin && modoEdicion">
            <label>Victorias:
              <input type="number" [(ngModel)]="estadisticasEdicion.victorias">
            </label><br>

            <label>Derrotas:
              <input type="number" [(ngModel)]="estadisticasEdicion.derrotas">
            </label><br>

            <label>Empates:
              <input type="number" [(ngModel)]="estadisticasEdicion.empates">
            </label><br>

            <label>Total de puntos:
              <input type="number" [(ngModel)]="estadisticasEdicion.total_puntos">
            </label><br>

            <button class="btn" (click)="guardarCambios()">Guardar cambios</button>
          </div>

        </div>

        <ng-template #cargando>
          <p>Cargando estadísticas...</p>
        </ng-template>
      </section>
    </div>

    <footer>
      <p>&copy; 2025 FutLab - Todos los derechos reservados</p>
    </footer>
  `,
  styleUrls: ['./estadisticas.component.css'],
  imports: [CommonModule, RouterModule, FormsModule]
})
export class EstadisticasComponent {

  // variables
  equipoId: number = 0;
  nombreEquipo: string = '';
  estadisticas: Estadisticas_equipos | any = null;
  estadisticasEdicion: any = null;
  modoEdicion: boolean = false;
  esAdmin: boolean = false;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {

    // Comprobación de si es administrador
    const rolGuardado = localStorage.getItem('admin');
    this.esAdmin = rolGuardado === '1';

    // cargar datos equipo
    this.route.params.subscribe(params => {
      this.equipoId = +params['id'];
      this.cargarDatos(this.equipoId);
    });
  }

  cargarDatos(id: number) {

    // obtención nombre de equipo
    fetch(`http://3.233.120.201/api.php/equipos/${id}`)
      .then(res => res.json())
      .then(data => {
        this.nombreEquipo = data.nombre;
      });

      // obtención estadisticas
    fetch(`http://3.233.120.201/api.php/estadisticas_equipos`)
      .then(res => res.json())
      .then(data => {

        const tabla = data.estadisticas_equipos;
        const record = tabla.records.find((rec: any) => rec[1] === id);

        if (record) {
          const estadistica: any = {};
          tabla.columns.forEach((col: string, index: number) => {
            estadistica[col] = record[index];
          });
          this.estadisticas = estadistica;
        }
      });
  }

  // modo edición
  toggleEdicion() {
    if (!this.esAdmin) return;

    if (!this.modoEdicion) {
      this.estadisticasEdicion = JSON.parse(JSON.stringify(this.estadisticas));
    } else {
      this.estadisticasEdicion = null;
    }

    this.modoEdicion = !this.modoEdicion;
  }


  // guardar cambios en API
  guardarCambios() {

    if (!this.esAdmin || !this.estadisticasEdicion) return;

    fetch(`http://3.233.120.201/api.php/estadisticas_equipos/${this.estadisticasEdicion.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(this.estadisticasEdicion)
    })
    .then(res => {
      if (!res.ok) throw new Error();
      return res.json();
    })
    .then(() => {
      console.log("Estadísticas actualizadas correctamente");
      this.estadisticas = JSON.parse(JSON.stringify(this.estadisticasEdicion));
      this.modoEdicion = false;
      this.estadisticasEdicion = null;
    })
    .catch(() => {
      console.log("Error al actualizar las estadísticas.");
    });
  }
}
