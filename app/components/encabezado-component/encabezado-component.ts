import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-encabezado-component',
  imports: [RouterLink, RouterLinkActive, NgFor],
  templateUrl: './encabezado-component.html',
  styleUrl: './encabezado-component.css'
})
export class EncabezadoComponent {
menu = [
    { label: 'Inicio', path: '/inicio' },
    { label: 'Productos', path: '/productos' },
    { label: 'Modificar', path: '/modificar' },
    { label: 'Entrada', path: '/entrada' },
    { label: 'Salida', path: '/salida' },
    { label: 'Proveedores', path: '/proveedores'},
    { label: 'Reportes', path: '/reportes' },
  ];
}
