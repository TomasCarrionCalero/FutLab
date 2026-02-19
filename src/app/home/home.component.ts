import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Equipos } from '../interfaces/equipos';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
  <body>

  <!-- HEADER SUPERIOR -->
  <div class="header-container">
    <header>
      <div class="logo">
        <img src="assets/img/LogoFutLab.png" alt="FutLab Logo">
      </div>
      <h1 class="titulofutlab">FutLab</h1>

      <ng-container *ngIf="usuario; else loginLink">
        <span class="user-greeting">Usuario: {{ usuario }}</span>

        <button class="btn-login" (click)="modoEditar = true">Modificar mi usuario</button>

        <!-- Formulario de edición -->
        <div *ngIf="modoEditar" class="form-editar">
          <h3>Modificar Datos</h3>

          <label>Nombre:</label>
          <input [(ngModel)]="usuarioEdit.nombre">

          <label>Contraseña:</label>
          <input [(ngModel)]="usuarioEdit.contrasena" type="password">

          <button class="btn" (click)="guardarCambios()">Guardar</button>
          <button class="btn" (click)="modoEditar = false">Cancelar</button>
        </div>

        <button class="btn-login" (click)="logout()">Cerrar sesión</button>
      </ng-container>

      <ng-template #loginLink>
        <a class="btn-login" [routerLink]="['/login']">Iniciar Sesión</a>
      </ng-template>
    </header>
  </div>

  <!-- NAV -->
  <div class="header-container">
    <nav>
      <ul>
        <li><a [routerLink]="['/deportes']">Deportes</a></li>
        <li><a [routerLink]="['/productos']">Productos</a></li>
        <li><a [routerLink]="['/sobrenosotros']">Sobre Nosotros</a></li>
      </ul>
    </nav>
  </div>

  <!-- ADMIN -->
  <section *ngIf="rol === 'admin'" class="section">
    <h2>Panel de administración</h2>
    <div class="usuarios-container">
      <div class="usuario" *ngFor="let user of usuarios">
        <h2>{{ user.nombre }}</h2>
        <button class="btn" (click)="eliminarUsuario(user.id)">Eliminar</button>
      </div>
    </div>
  </section>

  <!-- EQUIPOS -->
  <section id="equipos" class="section">
    <h2>Equipos analizados</h2>
    <div class="equipos-container">
      <div class="equipo" *ngFor="let equipo of equipos">
        <h3>{{ equipo.nombre }}</h3>
      </div>
    </div>
    <a [routerLink]="['/equipos']" class="btn">Ver más</a>
  </section>

  <!-- PRODUCTOS -->
  <section id="tienda" class="section">
    <h2>Productos</h2>
    <div class="tienda">
      <a [routerLink]="['/productos']">
        <img src="assets/img/camiseta.png" alt="Camiseta Oficial">
      </a>
      <a [routerLink]="['/productos']" class="btn">Ver productos</a>
    </div>
  </section>

  <footer>
    <p>&copy; 2025 FutLab - Todos los derechos reservados</p>
  </footer>

  </body>
  `,
  styleUrl: './home.component.css',
  imports: [CommonModule, RouterModule, FormsModule]
})
export class HomeComponent implements OnInit {
  
  equipos: Equipos[] = [];
  usuarios: { id: number, nombre: string }[] = [];

  usuario: string | null = null;
  rol: string | null = null;

  modoEditar = false;

  usuarioEdit = {
    id: 0,
    nombre: '',
    contrasena: ''
  };

  constructor(private router: Router) {}

  ngOnInit(): void {
    // carga sesión y equipos
    this.usuario = localStorage.getItem('usuario');
    if (this.usuario) this.obtenerRolUsuario();

    fetch('http://3.233.120.201/api.php/equipos')
      .then(res => res.json())
      .then((data) => {
        const cols = data.equipos.columns;
        this.equipos = data.equipos.records.map((rec: any[]) => {
          const obj: any = {};
          cols.forEach((c: string, i: number) => obj[c] = rec[i]);
          return obj;
        });
      })
      .catch(err => console.error('Error al cargar los equipos:', err));
  }
    //Comprobación del rol
  obtenerRolUsuario() {
    fetch('http://3.233.120.201/api.php/usuarios')
      .then(res => res.json())
      .then(data => {
        
        const cols = data.usuarios.columns;
        const recs = data.usuarios.records;

        const usuarioActual = recs.find(
          (r: any[]) => r[cols.indexOf('nombre')] === this.usuario
        );

        if (usuarioActual) {
          const id = usuarioActual[cols.indexOf('id')];
          const nombre = usuarioActual[cols.indexOf('nombre')];
          const contrasena = usuarioActual[cols.indexOf('contrasena')];
          const rol = usuarioActual[cols.indexOf('rol')];
        
          // guardado de sesión
          localStorage.setItem('usuario_id', id.toString());
          localStorage.setItem('usuario', nombre);
          localStorage.setItem('admin', rol == 1 ? '1' : '0');
        
          this.usuarioEdit = { id, nombre, contrasena };
          this.rol = rol == 1 ? 'admin' : 'usuario';
        
          if (this.rol === 'admin') this.cargarUsuarios();
        }
        
      })
      .catch(err => console.error('Error al obtener el rol del usuario:', err));
  }

  cargarUsuarios() {
    // cargar los usuarios mediante fetch
    fetch('http://3.233.120.201/api.php/usuarios')
      .then(res => res.json())
      .then(data => {
        const cols = data.usuarios.columns;
        this.usuarios = data.usuarios.records.map((rec: any[]) => {
          const obj: any = {};
          cols.forEach((c: string, i: number) => obj[c] = rec[i]);
          return { id: obj.id, nombre: obj.nombre };
        });
      })
      .catch(err => console.error('Error al cargar los usuarios:', err));
  }

  guardarCambios() {
    // actualizar los datos del usuario
    const body = {
      nombre: this.usuarioEdit.nombre,
      contrasena: this.usuarioEdit.contrasena
    };

    fetch(`http://3.233.120.201/api.php/usuarios/${this.usuarioEdit.id}`, {
      method: 'PUT',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    })
    .then(res => {
      if (!res.ok) throw new Error("Error al actualizar usuario");
      console.log("Datos actualizados correctamente");

      // Actualiza localStorage
      this.usuario = this.usuarioEdit.nombre;
      localStorage.setItem("usuario", this.usuarioEdit.nombre);

      this.modoEditar = false;
    })
    .catch(err => console.error("Error actualizando usuario:", err));
  }

  eliminarUsuario(id: number) {
    // Obtener todos los items del carrito
    fetch(`http://3.233.120.201/api.php/carrito`)
      .then(res => res.json())
      .then(data => {
        const cols: string[] = data.carrito.columns;
        const records: any[][] = data.carrito.records;
        
        const itemsUsuario = records.filter(r => r[cols.indexOf('usuario_id')] === id);
    
        return Promise.all(itemsUsuario.map((item: any[]) => {
          const itemId = item[cols.indexOf('id')];
          return fetch(`http://3.233.120.201/api.php/carrito/${itemId}`, {
            method: 'PUT',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ usuario_id: null })
          });
        }));
      })
      .then(() => {
        return fetch(`http://3.233.120.201/api.php/usuarios/${id}`, {
          method: 'DELETE'
        });
      })
      .then(() => {
        this.usuarios = this.usuarios.filter(u => u.id !== id);
        console.log("Usuario eliminado correctamente y carrito desvinculado.");
      })
      .catch(err => console.error("Error al eliminar usuario:", err));
  }
  
  
  
  logout() {
    // cerrar sesión
    localStorage.removeItem('usuario');
    localStorage.removeItem('usuario_id');
    localStorage.removeItem('admin');
  
    this.usuario = null;
    this.rol = null;
  
    this.router.navigate(['/home']);
  }
  
}
