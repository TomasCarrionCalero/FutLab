import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sugerencias',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  styleUrls: ['./sugerencias.component.css'],
  template: `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FutLab - Sugerencias</title>
</head>
<body>
<div class="page-container">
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

    <div class="content">
        <h2>Buzón de sugerencias</h2>
        <textarea [(ngModel)]="mensaje" placeholder="Escribe tu sugerencia..." rows="5"></textarea>
        <br>
        <button class="btn" (click)="enviar()">Enviar sugerencia</button>

        <hr>

        <div *ngFor="let s of sugerencias">
            <p><strong>{{ s.usuario_id || 'Anónimo' }}</strong></p>
            <p>{{ s.mensaje }}</p>
            <hr>
        </div>

        <a [routerLink]="['/home']" class="btn">Volver al inicio</a>
    </div>

    <footer>
        <p>&copy; 2025 FutLab - Todos los derechos reservados</p>
    </footer>
</div>
</body>
</html>
  `
})
export class SugerenciasComponent {
  mensaje: string = '';
  sugerencias: any[] = [];

  enviar() {
    // lógica para enviar la sugerencia
    if (!this.mensaje.trim()) {
      console.log("Escribe una sugerencia");
      return;
    }

    const body = {
      mensaje: this.mensaje,
      usuario_id: localStorage.getItem('usuario_id')
    };


    // inserción de la sugerencia en la BD mediante fetch
    fetch('http://3.233.120.201/api.php/sugerencias', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
      .then(res => res.json())
      .then(() => {
        console.log("Gracias por tu sugerencia 😊");
        this.mensaje = '';
      })
      .catch(() => console.log("Error al enviar sugerencia"));
  }
}
