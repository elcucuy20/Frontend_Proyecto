import { Component } from '@angular/core';
import { db } from '../../db';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-productos-component',
  imports: [FormsModule,CommonModule],
  templateUrl: './productos-component.html',
  styleUrl: './productos-component.css'
})
export class ProductosComponent {
  datos=new db();

}
