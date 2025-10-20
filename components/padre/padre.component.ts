import { Component } from '@angular/core';
import { HijoComponent } from '../hijo/hijo.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-padre',
  standalone: true,
  imports: [CommonModule, HijoComponent],
  templateUrl: './padre.component.html',
   styleUrls: ['./padre.component.css']
})
export class PadreComponent {
  mensajeParaHijo = 'Hola desde el componente padre 👋';
  mensajeRecibido = '';

  recibirMensaje(mensaje: string) {
    this.mensajeRecibido = mensaje;
  }
}
