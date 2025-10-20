import { Component } from '@angular/core';
import {db} from '../comp1/db';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-comp1',
  standalone: true,
  imports: [FormsModule, CommonModule], 
  templateUrl: './comp1.html',
  styleUrl: './comp1.css',
  template: ''
})
export class Comp1 {
  userIsInvalid = false;
  mensaje = '¡Hola desde el componente!';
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
 showUsers = true; //para ver la lista de usuarios
 searchText = ''; //variable para el texto del buscador

  // Método para agregar usuario
  addUser() {
    // Calcular id automáticamente
    const lastId = this.database.list_users.length > 0 
      ? this.database.list_users[this.database.list_users.length - 1].id 
      : 0;

    this.newUser.id = lastId + 1;

    // Insertar en la "db"
    this.database.list_users.push({ ...this.newUser });

    // Reiniciar formulario
    this.newUser = { id: 0, name: '', age: 0, email: '' };
  }
  //metodo para ver la lista de usuarios
    toggleUsers() {
    this.showUsers = !this.showUsers;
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


