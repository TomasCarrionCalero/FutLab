import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  template: `

<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FutLab - Login</title>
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
        <a [routerLink]="['rime/home']" style="text-decoration: none; color: white;">FutLab</a>
      </h1>
    </header>
  </div>

  <div class="login-container">
    <form class="login-form" (ngSubmit)="onLogin()">
      <h2>Iniciar sesión</h2>
      <input type="text" class="input-field" placeholder="Usuario" [(ngModel)]="username" name="username" required>
      <input type="password" class="input-field" placeholder="Contraseña" [(ngModel)]="password" name="password" required>
      <button type="submit" class="btn-common">Acceder</button>

      <div class="register-container">
        <p>¿No tienes cuenta? <a class="btn-common" [routerLink]="['/register']">Registrarse</a></p>
      </div>
    </form>
  </div>

  <footer>
    <p>&copy; 2025 FutLab - Todos los derechos reservados</p>
  </footer>
  `,
  styleUrl: './login.component.css',
  imports: [CommonModule, RouterModule, FormsModule]
})
export class LoginComponent {

  // variables
  username: string = '';
  password: string = '';

  constructor(private router: Router) {}

    // método asíncrono que se ejecuta al enviar el formulario de login
  async onLogin() {
    try {

      // api y petición HTTP usando fetch
      const url = `http://3.233.120.201/api.php/usuarios?filter=nombre,eq,${this.username}`;
      const response = await fetch(url);
  
      if (!response.ok) throw new Error('Error al consultar la API');
  
      // obtención de los registro de usarios devueltos por la API
      const data = await response.json();
      const records = data.usuarios?.records;
  

      /* comprueba si el usuario existe, valida la contraseña, guarda los datos y el rol,
         redirige al home si el login es correcto y gestiona los posibles errores*/

      if (records && records.length > 0) {
        const user = records[0];
        console.log('ID del usuario desde login:', user[0]);
  
        const dbPassword = user[3];
        const rol = user[2];
  
        if (dbPassword === this.password) {
  
          localStorage.setItem('usuario', this.username);
          localStorage.setItem('usuario_id', user[0]);
  
          if (rol === 1) {
            localStorage.setItem('admin', "true");
          } else {
            localStorage.setItem('admin', "false");
          }
  
          console.log('Login exitoso');
          this.router.navigate(['/home']);
  
        } else {
          console.log('Contraseña incorrecta');
        }
  
      } else {
        console.log('Usuario no encontrado');
      }
  
    } catch (error) {
      console.error('Error en login:', error);
      console.log('Ocurrió un error al intentar iniciar sesión.');
    }
  }
}
  
