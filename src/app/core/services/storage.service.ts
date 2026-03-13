import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StorageService {
  guardar<T>(clave: string, datos: T): void {
    try {
      const json = JSON.stringify(datos);
      localStorage.setItem(clave, json);
    } catch (error) {
      console.error(`Error al guardar ${clave} en local storage`);
    }
  }

  obtener<T>(clave: string): T | null {
    try {
      const json = localStorage.getItem(clave);
      if (!json) return null;
      return JSON.parse(json) as T;
    } catch (error) {
      console.error(`Error al obtener ${clave} de localStorage`, error);
      return null;
    }
  }
  eliminar(clave: string): void {
    localStorage.removeItem(clave);
  }
  limpiarTodo(): void {
    localStorage.clear();
  }
  existe(clave: string): boolean {
    return localStorage.getItem(clave) !== null;
  }
}
