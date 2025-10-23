import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-proveedores-component',
  imports: [CommonModule, FormsModule],
  templateUrl: './proveedores-component.html',
  styleUrl: './proveedores-component.css'
})
export class ProveedoresComponent {
  proveedores = [
    { nombre: 'Coca Cola', contacto: 'ventas@cocacola.com.mx', producto: 'Refrescos' },
    { nombre: 'Pepsico', contacto: 'contacto@pepsico.com', producto: 'Bebidas y sabritas' },
    { nombre: 'Barcel', contacto: 'proveedores@barcel.com', producto: 'Botanas' }
  ];

  pedidos = [
    { fecha: '2025-01-05', proveedor: 'Coca Cola', producto: 'Coca Cola 3L', cantidad: 20 },
    { fecha: '2025-01-10', proveedor: 'Pepsico', producto: 'Pepsi 600ml', cantidad: 15 },
    { fecha: '2025-01-12', proveedor: 'Barcel', producto: 'Takis Fuego', cantidad: 30 }
  ];

  nuevoProveedor = {
    nombre: '',
    contacto: '',
    producto: ''
  };

  agregarProveedor() {
    if (
      this.nuevoProveedor.nombre &&
      this.nuevoProveedor.contacto &&
      this.nuevoProveedor.producto != null
    ){
      this.proveedores.push({ ...this.nuevoProveedor });
      this.nuevoProveedor = { nombre: '', contacto: '', producto: '' };
      alert('✅ Proveedor agregado correctamente');
    }else{
      alert('⚠️ Llena todos los campos correctamente');
    }
    
  } 
}
