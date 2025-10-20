import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private storageKey = 'usuarios_guardados';

  guardar(data: any): void {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  obtener(): any {
    const datos = localStorage.getItem(this.storageKey);
    return datos ? JSON.parse(datos) : null;
  }

  limpiar(): void {
    localStorage.removeItem(this.storageKey);
  }
}
