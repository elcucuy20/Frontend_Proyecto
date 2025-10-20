import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface usuario{
  id:number;
  name: string,
  age: number;
  email: string;
}
@Component({
  selector: 'app-compo-hijo-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './compo-hijo-component.html',
  styleUrl: './compo-hijo-component.css'


})
export class CompoHijoComponent {
  @Input() userr:usuario[]=[];
@Input() data:any = {}; // Definir la propiedad que recibirá el valor
showUsers = true; 
//metodo para ver la lista de usuarios
    toggleUsers() {
    this.showUsers = !this.showUsers;
  }

  deleteUser(id: number) {
    this.userr = this.userr.filter(user => user.id !== id);
  }
  
}
      