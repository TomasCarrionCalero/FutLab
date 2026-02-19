import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-deportes',
  standalone: true,
  template: `

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Deportes - FutLab</title>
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
        <h2>Analizamos los siguientes deportes:</h2>
        <div class="deportes-container">
            <div class="deporte">
                <h3>Fútbol</h3>
                <img class="imgdeporte" src="assets/img/LogoFutLab.png" alt="Fútbol"><br>
                <a [routerLink]="['/equipos']" class="btn">Ver Equipos</a>
            </div>
            <div class="deporte">
                <h3>Baloncesto</h3>

                <img class="imgdeporte" src="assets/img/LogoFutLab.png" alt="Baloncesto">
                <p>Próximamente</p>
            </div>
            <div class="deporte">
                <h3>Tenis</h3>
                <img class="imgdeporte" src="assets/img/LogoFutLab.png" alt="Tenis">
                <p>Próximamente</p>
            </div>
            <div class="deporte">
                <h3>Hockey</h3>
                <img class="imgdeporte" src="assets/img/LogoFutLab.png" alt="Hockey">
                <p>Próximamente</p>
            </div>
        </div>
    </section>


    <footer>
        <p>&copy; 2025 FutLab - Todos los derechos reservados</p>
    </footer>
</body>
</html>

  `,
  
  styleUrl: './deportes.component.css',
  imports: [CommonModule, RouterModule]
})
export class DeportesComponent {

}
