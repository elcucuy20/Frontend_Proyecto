import { Component, signal, Input } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Comp1 } from '../components/comp1/comp1';
import { CompoPadreComponent } from '../components/compo-padre-component/compo-padre-component';
import { EncabezadoComponent } from '../components/encabezado/encabezado.component';
import { UsersComponent } from '../components/users/users';
import { UserCardComponent } from '../components/users-card/users-card';


@Component({
  selector: 'app-root',   //nombre de componente
  standalone: true,
  imports: [RouterOutlet, EncabezadoComponent, Comp1,
    CompoPadreComponent, UsersComponent,UserCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})


export class App {
  protected readonly title = signal('Bienvenidos Todos');

}
