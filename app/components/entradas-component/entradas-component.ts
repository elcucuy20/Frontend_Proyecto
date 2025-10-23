import { Component } from '@angular/core';
import { db } from '../../db';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-entradas-component',
  imports: [FormsModule,CommonModule],
  templateUrl: './entradas-component.html',
  styleUrl: './entradas-component.css'
})
export class EntradasComponent {
   productos: any[] = [];
  nuevoProducto = {
    id: 0,
    nombreP: '',
    stock: 0,
    Precio: 0,
    Caducidad: '',
    Volumen: '',
    Proveedor: ''
  };

  constructor() {
    const database = new db();
    this.productos = database.producto;
  }

  // Método para agregar productos
  agregarProducto() {
    if (
      this.nuevoProducto.id &&
      this.nuevoProducto.nombreP &&
      this.nuevoProducto.stock >= 0
    ) {
      this.productos.push({ ...this.nuevoProducto }); // Agregar copia del producto
      this.limpiarFormulario();
      alert('✅ Producto agregado correctamente');
    } else {
      alert('⚠️ Llena todos los campos correctamente');
    }
  }

  // Limpiar formulario
  limpiarFormulario() {
    this.nuevoProducto = {
      id: 0,
      nombreP: '',
      stock: 0,
      Precio: 0,
      Caducidad: '',
      Volumen: '',
      Proveedor: ''
    };
  }
}
