import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hijo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hijo.component.html',
})
export class HijoComponent {
  @Input() mensaje!: string;
  @Output() mensajeEnviado = new EventEmitter<string>();

  enviarAlPadre() {
    this.mensajeEnviado.emit('Mensaje desde el hijo 😄');
  }
}
