import { Component, Input } from '@angular/core';
import { db } from '../../db';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Productos{
  id: number,
  nombreP: string,
  stock: number,
  Precio: number,
  Caducidad: string,
  Volumen: string,
  Proveedor: string
}

@Component({
  selector: 'app-inicio-component',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './inicio-component.html',
  styleUrl: './inicio-component.css'
})
export class InicioComponent {
  productos: any[] = [];
  columnas: string[] = [];
  totalProductos = 0;
  totalStock = 0;
  stockBajo: any[] = [];
  productoMasCaro: any = null;
  productoMasBarato: any = null;

  constructor(){
    const database=new db();
    this.productos=database.producto;
    this.calcularResumen();
    if(this.productos.length>0){
      this.columnas = Object.keys(this.productos[0]);
    }
  }

  calcularResumen() {
    this.totalProductos = this.productos.length;

    this.totalStock = this.productos
      .reduce((acc, producto) => acc + producto.stock, 0);

    this.stockBajo = this.productos
      .filter(p => p.stock < 10);

    this.productoMasCaro = this.productos
      .reduce((max, p) => (p.Precio > max.Precio ? p : max));

    this.productoMasBarato = this.productos
      .reduce((min, p) => (p.Precio < min.Precio ? p : min));
  }

  


}
