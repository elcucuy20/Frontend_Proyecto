import { Component, Output,EventEmitter } from '@angular/core';
import { CompoHijoComponent } from '../compo-hijo-component/compo-hijo-component';
import{db} from '../comp1/db'
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 


@Component({
  selector: 'app-compo-padre-component',
  standalone: true,
  imports: [CompoHijoComponent, CommonModule, FormsModule],
  templateUrl: './compo-padre-component.html',
  styleUrl: './compo-padre-component.css'
})
export class CompoPadreComponent {
  //mensaje = "Mensaje desde modelo padre";

datos= new db();
  user ={
    
  id:this.datos.list_users[0].id,
  name:this.datos.list_users[0].name,
  age:this.datos.list_users[0].age,
  email:this.datos.list_users[0].email
 
}

// Instancia de tu "db"
  database = new db();

  // Objeto temporal para capturar datos del formulario
  newUser = {
    id: 0,
    name: '',
    age: 0,
    email: ''
  };

 searchText = ''; //variable para el texto del buscador

// Método para agregar usuario
  addUser() {
    this.newUser.id = this.datos.list_users.length+1;
    this.datos.list_users.push({...this.newUser})
    this.newUser = {id:0, name:"", age:0, email:""};
    console.log("Usuario Agregado");

    // Reiniciar formulario
    this.newUser = { id: 0, name: '', age: 0, email: '' };
  }
 
  deleteUser(id: number) {
    this.database.list_users = this.database.list_users.filter(user => user.id !== id);
  }
  searchResult: any[] = [];  // aquí guardamos los resultados

// Método que busca y guarda el resultado
searchUser() {
  const text = this.searchText.toLowerCase().trim();
  if (!text) {
    this.searchResult = [];
    return;
  }
  this.searchResult = this.database.list_users.filter(u =>
    u.name.toLowerCase().includes(text)
  );
}
}

