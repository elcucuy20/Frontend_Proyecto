import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../app/servicios/api.service';
import { StorageService } from '../../app/servicios/storage.service';
import { UserCardComponent } from '../users-card/users-card';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-users',
  standalone: true,
  imports:[UserCardComponent, FormsModule],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class UsersComponent implements OnInit {
  usuarios: any[] = [];
  cargando = false;

  constructor(
    private apiService: ApiService,
    private storageService: StorageService
  ) {}

  ngOnInit(): void {
    const guardados = this.storageService.obtener();

    if (guardados) {
      this.usuarios = guardados;
    } else {
      this.cargando = true;
      this.apiService.obtenerUsuarios().subscribe(data => {
         console.log('Datos recibidos:', data); 
        this.usuarios = data;
        this.storageService.guardar(data);
        this.cargando = false;
      });
    }
  }

  limpiar(): void {
    this.storageService.limpiar();
    this.usuarios = [];
  }
}
