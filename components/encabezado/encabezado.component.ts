import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
//import { NgForOf } from "../../../node_modules/@angular/common/index";

@Component({
  selector: 'app-encabezado',
  standalone: true,
  imports: [RouterLink, RouterLinkActive,NgFor],
  templateUrl: './encabezado.component.html',
  styleUrl: './encabezado.component.css'
})
export class EncabezadoComponent {
menu = [
    { label: 'Principal', path: '/home' },
    { label: 'Usuarios', path: '/usuarios' },
    { label: 'Formularios', path: '/formularios' },
    { label: 'Servicio API', path: '/Servicio Api' },
    { label: 'Contacto', path: '/contacto' },
    { label: 'Eventos', path: '/padre' },
    { label: 'Acerca de', path: '/acerca' }
  ];
}
