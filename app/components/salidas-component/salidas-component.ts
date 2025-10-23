import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-salidas-component',
  imports: [CommonModule,FormsModule],
  templateUrl: './salidas-component.html',
  styleUrl: './salidas-component.css'
})
export class SalidasComponent {
  // Lista ficticia
  salidas = [
    { fecha: '2025-01-10', producto: 'Coca Cola 3L', cantidad: 5, motivo: 'Venta' },
    { fecha: '2025-01-11', producto: 'Oreo', cantidad: 3, motivo: 'Pérdida' },
    { fecha: '2025-01-12', producto: 'Takis', cantidad: 2, motivo: 'Uso interno' }
  ];

  nuevaSalida = {
    producto: '',
    fecha: '',
    cantidad: 0,
    motivo: ''
  };

  registrarSalida() {
    this.salidas.push({ ...this.nuevaSalida });
    this.nuevaSalida = { producto: '', fecha: '', cantidad: 0, motivo: '' };
  }
}
