import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  template: `
  <!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FutLab - Registro</title>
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

    <div class="register-container">
    <form class="register-form" (ngSubmit)="onRegister()">
      <h2>Registrarse</h2>
      <input type="text" class="input-field" placeholder="Nombre de usuario" [(ngModel)]="username" name="username" required>
      <input type="password" class="input-field" placeholder="Contraseña" [(ngModel)]="password" name="password" required>
      <button type="submit" class="btn-common">Registrarse</button>
      <div class="login-container">
        <p>¿Ya tienes cuenta? 
          <a class="btn-common" [routerLink]="['/login']">Iniciar sesión</a>
        </p>
      </div>
    </form>
    </div>

    <footer>
        <p>&copy; 2025 FutLab - Todos los derechos reservados</p>
    </footer>
</body>
</html>
  `,
  styleUrl: './register.component.css',
  imports: [CommonModule, RouterModule, FormsModule]
})
export class RegisterComponent {

  //variables
  username: string = '';
  password: string = '';

  constructor(private router: Router) {}

  async onRegister() {
    // envía los datos del nuevo usuario a la API con una petición POST
    try {
      const response = await fetch('http://3.233.120.201/api.php/usuarios', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          nombre: this.username,
          contrasena: this.password, 
          rol: 2
        })
      });

    // procesa la respuesta del servidor y comprueba si el registro se ha hecho
      const text = await response.text();
      let result;
      try {
        result = JSON.parse(text);
      } catch (e) {
        console.error('Respuesta inválida del servidor:', text);
        throw new Error('Respuesta inválida del servidor');
      }

    // redirige al login si el registro es correcto o muestra errores si no
      if (response.ok) {
        console.log(result.message || 'Registro exitoso. Ya puedes iniciar sesión.');
        this.router.navigate(['/login']);
      } else {
        console.log(result.error || 'Error al registrar el usuario.');
      }
    } catch (err) {
      console.error('Error al registrar:', err);
    }
  }
}