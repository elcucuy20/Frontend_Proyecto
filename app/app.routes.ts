import { Routes } from '@angular/router';
import { InicioComponent } from './components/inicio-component/inicio-component';
import { ProductosComponent } from './components/productos-component/productos-component';
import { ModificarPComponent } from './components/modificar-p-component/modificar-p-component';
import { EntradasComponent } from './components/entradas-component/entradas-component';
import { SalidasComponent } from './components/salidas-component/salidas-component';
import { ProveedoresComponent } from './components/proveedores-component/proveedores-component';
import { ReportesComponent } from './components/reportes-component/reportes-component';

export const routes: Routes = [
  { path: '', redirectTo: '/inicio', pathMatch: 'full' }, // redirección inicial
  { path: 'inicio', component: InicioComponent },
  { path: 'productos', component: ProductosComponent },
  { path: 'modificar', component: ModificarPComponent },
  { path: 'entrada', component: EntradasComponent },
  { path: 'salida', component: SalidasComponent },
  { path: 'proveedores', component: ProveedoresComponent },
  { path: 'reportes', component: ReportesComponent },
  { path: '**', redirectTo: '/inicio' } // ruta por defecto si no existe
];

