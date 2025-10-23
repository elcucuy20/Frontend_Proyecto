import { Component } from '@angular/core';
import { db } from '../../db';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-modificar-p-component',
  imports: [FormsModule,CommonModule],
  templateUrl: './modificar-p-component.html',
  styleUrl: './modificar-p-component.css'
})
export class ModificarPComponent {
 datos=new db();
 id_buscar: number = 0;
 usuarioenc: any = null;

  buscador(id: number){
    this.usuarioenc = this.datos.producto.find( u => u.id === id ) ||  null;

    if(this.usuarioenc){
      console.log("Usuario encontrado: ", this.usuarioenc)
    }else{
      console.log("No encontrado")
    }
  }

}
