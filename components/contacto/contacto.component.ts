import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contacto.component.html',
})
export class ContactoComponent {
  correo = '';
  enviar() {
    alert(`Correo enviado a: ${this.correo}`);
  }
}
