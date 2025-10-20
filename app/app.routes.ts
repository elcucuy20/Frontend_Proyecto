import { Routes } from '@angular/router';

import { Comp1} from '../components/comp1/comp1';
import { CompoPadreComponent } from '../components/compo-padre-component/compo-padre-component';
import { AcercaDe} from '../components/acerca-de/acerca-de';
import { FormularioComponent } from './formulario/formulario';
import { UsersComponent } from '../components/users/users';
import { ContactoComponent } from '../components/contacto/contacto.component';
import { PadreComponent } from '../components/padre/padre.component';


export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' }, // redirección inicial
  { path: 'home', component: Comp1 },
  { path: 'usuarios', component: CompoPadreComponent },
  { path: 'formularios', component: FormularioComponent },
  { path: 'Servicio Api', component: UsersComponent },
  { path: 'contacto', component: ContactoComponent },
  { path: 'padre', component: PadreComponent },
  { path: 'acerca', component: AcercaDe },
  { path: '**', redirectTo: '/home' } // ruta por defecto si no existe
];