import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './inicio.component.html',
})
export class InicioComponent {
  nombre = '';
  mostrar = true;
  lista = ['Evento Angular', 'Conferencia JS', 'Workshop TypeScript'];
}
