import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sobrenosotros',
  standalone: true,
  template: `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FutLab - Sobre Nosotros</title>
</head>
<body>
<div class="page-container">
    <div class="header-container">
        <header>
            <div class="logo">
                <a [routerLink]="['/home']">
                    <img  src="assets/img/LogoFutLab.png" alt="FutLab Logo">
                </a>
            </div>
            <h1 class="titulofutlab">
                <a [routerLink]="['/home']" style="text-decoration: none; color: white;">FutLab</a>
            </h1>
        </header>
    </div>

    <div class="content">
        <h2>Sobre Nosotros</h2><br>
        <p>FutLab es una plataforma dedicada a los apasionados del fútbol. Nuestro objetivo es ofrecer un espacio donde los equipos, jugadores y aficionados puedan conectarse, informarse de los equipos  que tenemos en nuestros deportes y sus correspondientes estadísticas y acceder a productos exclusivos.</p>
        <p>Presumimos de análisis exactos de estadísticas y los mejores productos.</p>
        <p>Tomás Carrión Calero - 2CFS-DAW / PFC.</p><br><br>
        
        <a [routerLink]="['/home']" class="btn">Volver al inicio</a>
        <a [routerLink]="['/sugerencias']" class="btn">Buzón de sugerencias</a>
    </div>

    <footer>
        <p>&copy; 2025 FutLab - Todos los derechos reservados</p>
    </footer>
</div>
</body>
</html>
`,
  
  styleUrl: './sobrenosotros.component.css',
  imports: [CommonModule, RouterModule]
})
export class SobrenosotrosComponent {}
