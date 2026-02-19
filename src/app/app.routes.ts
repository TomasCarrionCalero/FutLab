import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './app/auth/login/login.component';
import { RegisterComponent } from './app/auth/register/register.component';
import { DeportesComponent } from './deportes/deportes.component';
import { EquiposComponent } from './equipos/equipos.component';
import { ProductosComponent } from './productos/productos.component';
import { EstadisticasComponent } from './estadisticas/estadisticas.component';
import { SobrenosotrosComponent } from './sobrenosotros/sobrenosotros.component';
import { SugerenciasComponent } from './sugerencias/sugerencias.component';


export const routes: Routes = [
    {path: '', component: HomeComponent,title: 'Home page'},
    {path: 'home', component: HomeComponent, title: 'Home page'},
    {path: 'login', component: LoginComponent},
    {path: 'register', component: RegisterComponent},
    {path: 'deportes', component: DeportesComponent},
    {path: 'equipos', component: EquiposComponent},
    {path: 'productos', component: ProductosComponent},
    {path: 'estadisticas/:id', component: EstadisticasComponent},
    {path: 'sobrenosotros', component: SobrenosotrosComponent},
    {path: 'sugerencias', component: SugerenciasComponent},

  ];