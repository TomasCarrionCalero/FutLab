import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-productos',
  standalone: true,
  template: `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Carrito de Compras</title>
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
      <h2>Productos</h2>
      <div class="productos-container">
        <div class="producto" *ngFor="let producto of productos">
          <h3>{{ producto.nombre }}</h3>
          <img [src]="producto.imagen" alt="producto" width="250" height="250">
          <p>Precio: {{ producto.precio }}€</p>
          <button class="btn" (click)="agregarAlCarrito(producto)">Agregar</button>
          <button class="btn" (click)="modificarProducto(producto)" *ngIf="isAdmin">Modificar</button>

        </div>
      </div>
    </section>

    <section class="section">
      <h2>Carrito de compras</h2>
      <div class="carrito-container">
        <ul id="lista-carrito">
          <li *ngFor="let item of carrito">
            {{ item.nombre }} - {{ item.precio }}€ x{{ item.cantidad }}
            <button class="btn-quantity" (click)="modificarCantidad(item, 1)">+</button>
            <button class="btn-quantity" (click)="modificarCantidad(item, -1)">-</button>
          </li>
        </ul>
        <p>Total: €{{ obtenerTotal() }}</p>
        <button class="btn" (click)="vaciarCarrito()">Vaciar Carrito</button>
        <button class="btn" (click)="pagar()">Pagar</button>
      </div>
    </section>

    <footer>
        <p>&copy; 2025 FutLab - Todos los derechos reservados</p>
    </footer>
</body>
</html>  `,
  styleUrl: './productos.component.css',
  imports: [CommonModule, RouterModule]
})
export class ProductosComponent {

  // arrays

  productos: any[] = [];
  carrito: any[] = [];

  // variable para controlar el rol
  isAdmin: boolean = false;

constructor(private router: Router, private http: HttpClient) {
  // comprobar sesión y rol
  const usuario = localStorage.getItem('usuario');
  const admin = localStorage.getItem('admin');

  if (!usuario && !admin) {
    this.router.navigate(['/login']);
  }

  this.isAdmin = admin === '1' || admin === 'true';
}


  ngOnInit() {
    // carga inicial de productos
    this.cargarProductos();
  }

  cargarProductos() {
    // obtención de productos con sus imágenes
    this.http.get<any>('http://3.233.120.201/api.php/productos')
      .subscribe({
        next: (data) => {
          const productosObj = data.productos;
          if (productosObj && productosObj.columns && productosObj.records) {
            this.productos = productosObj.records.map((registro: any[]) => {
              const producto: any = {};
              productosObj.columns.forEach((col: string, index: number) => {
                producto[col] = registro[index];
              });
  
              // asignación de imagen según el nombre del producto
              let imagen = 'assets/img/default.png'; // por si no coincide
              switch (producto.nombre.toLowerCase()) {
                case 'balónnn':
                case 'balón':
                  imagen = 'assets/img/balon.png';
                  break;
                case 'camiseta':
                  imagen = 'assets/img/camiseta.png';
                  break;
                case 'gorrita':
                case 'gorra':
                  imagen = 'assets/img/gorra.png';
                  break;
              }
  
              return {
                id: producto.id,
                nombre: producto.nombre,
                precio: parseFloat(producto.precio),
                imagen
              };
            });
          } else {
            this.productos = [];
          }
        },
        error: (err) => {
          console.error('Error al cargar productos', err);
          console.log('No se pudieron cargar los productos desde la base de datos.');
        }
      });
  }
  
  agregarAlCarrito(producto: any) {
    // añade o incrementa producto
    const item = this.carrito.find(p => p.id === producto.id);
    if (item) {
      item.cantidad++;
    } else {
      this.carrito.push({ ...producto, cantidad: 1 });
    }
  }
  modificarCantidad(producto: any, cambio: number) {
    // modificación de cantidad del carrito
    const item = this.carrito.find(p => p.id === producto.id);
    if (item) {
      item.cantidad += cambio;
      if (item.cantidad <= 0) {
        this.carrito = this.carrito.filter(p => p.id !== producto.id);
      }
    }
  }

  vaciarCarrito() {
    // vaciar carrito
    this.carrito = [];
  }

  obtenerTotal(): number {
    // calcular el total
    return this.carrito.reduce((total, item) => total + item.precio * item.cantidad, 0);
  }

  modificarProducto(producto: any) {
    // actualización de precio para admins
    const nuevoPrecio = prompt("Nuevo precio del producto:", producto.precio.toString());
    if (!nuevoPrecio || isNaN(parseFloat(nuevoPrecio))) return;
  
    const datosActualizados = {
      nombre: producto.nombre,          
      precio: parseFloat(nuevoPrecio)  
    };
  
    fetch(`http://3.233.120.201/api.php/productos/${producto.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(datosActualizados)
    })
    .then(response => {
      if (!response.ok) throw new Error("Error al actualizar");
      return response.json();
    })
    .then(() => {
      producto.precio = parseFloat(nuevoPrecio); // Actualizamos localmente el precio
      console.log("Precio del producto actualizado en la base de datos");
    })
    .catch(err => {
      console.error(err);
      console.log("No se pudo actualizar el precio del producto");
    });
  }
  

  pagar() {
    // para registrar la compra en la base de datos
    const usuario_id = localStorage.getItem('usuario_id');
    if (!usuario_id || isNaN(parseInt(usuario_id, 10))) {
      console.log('Debes iniciar sesión para pagar.');
      return;
    }

    // Enviar todos los productos del carrito al backend
    const pedidos = this.carrito.map(item => ({
      usuario_id: parseInt(usuario_id, 10),
      producto_id: item.id,
      cantidad: item.cantidad
    }));
     
    // inserción en la BD
    fetch('http://3.233.120.201/api.php/carrito', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pedidos)
    })
    .then(response => {
      if (!response.ok) throw new Error('Error al procesar el pago');
      return response.json();
    })
    .then(data => {
      console.log('Compra registrada:', data);
      console.log('¡Gracias por tu compra!');
      this.vaciarCarrito();
    })
    .catch(error => {
      console.error('Error al enviar la compra:', error);
      console.log('Ocurrió un error al procesar la compra.');
    });
  }
}