import { CommonModule} from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Equipos } from '../interfaces/equipos';

@Component({
  selector: 'app-equipos',
  standalone: true,
    template: `

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Equipos - FutLab</title>
</head>
<body>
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

    <div class="header-container">
        <nav>
            <ul>
                <li><a [routerLink]="['/deportes']">Deportes</a></li>
                <li><a [routerLink]="['/productos']">Productos</a></li>
                <li><a [routerLink]="['/sobrenosotros']">Sobre Nosotros</a></li>
            </ul>
        </nav>
    </div>

    <section class="section">
      <h2>Tenemos las estadísticas de los siguientes equipos:</h2>
      <div class="equipos-container">
        <div class="equipo" *ngFor="let equipo of equipos">
          <h3>{{ equipo.nombre }}</h3>
          <a [routerLink]="['/estadisticas', equipo.id]" class="btn">Ver estadísticas</a>
        </div>
      </div>
    </section>


    <footer>
        <p>&copy; 2025 FutLab - Todos los derechos reservados</p>
    </footer>
</body>
</html>
  `,
  
  styleUrl: './equipos.component.css',
  imports: [CommonModule, RouterModule]
})
export class EquiposComponent {

  // array para los equipos
    equipos: Equipos[] = [];

  ngOnInit(): void {
        // petición a la API para la lista de equipos
    fetch('http://3.233.120.201/api.php/equipos')
      .then(res => res.json())
      .then(data => {

        // devolución de la API
        const columns = data.equipos.columns;
        const records = data.equipos.records;

        this.equipos = records.map((record: any[]) => {
          const obj: any = {};
          columns.forEach((col: string, index: number) => {
            obj[col] = record[index];
          });
          return obj as Equipos;
        });
      })
      .catch(err => {
        console.error('Error al cargar los equipos:', err);
      });
  }

}
