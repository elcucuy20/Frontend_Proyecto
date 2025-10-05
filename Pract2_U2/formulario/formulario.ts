import { Component, ViewChild, ElementRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule, CommonModule], 
  templateUrl: './formulario.html',
  styleUrls: ['./formulario.css'],
})
export class FormularioComponent {
  nombre: string = '';
  apellidos: string = '';
  edad: number | null = null;
  mostrarDatos: boolean = false;
  mensajeError: string = '';

  @ViewChild('nombreInput') nombreInput!: ElementRef;

  onSubmit() {
    this.mensajeError = '';

    if (!this.nombre.trim() || !this.apellidos.trim()) {
      this.mensajeError = 'Nombre y apellidos no pueden estar vacíos.';
      return;
    }

    if (this.edad === null || this.edad <= 0) {
      this.mensajeError = 'La edad debe ser un número positivo mayor a 0.';
      return;
    }

    this.mostrarDatos = true;
  }

  cerrar() {
    this.mostrarDatos = false;
    this.nombre = '';
    this.apellidos = '';
    this.edad = null;
    this.nombreInput.nativeElement.focus();
  }
}
