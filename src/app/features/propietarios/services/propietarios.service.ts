import { Injectable } from '@angular/core';
import { StorageService } from '../../../core/services/storage.service';
import { Propietario } from '../../../core/models/propietario.class';

@Injectable({
  providedIn: 'root',
})
export class PropietariosService {
  private readonly CLAVE = 'propietarios';

  constructor(private storage: StorageService) {}

  obtenerTodos(): Propietario[] {
    const data = this.storage.obtener<Propietario[]>(this.CLAVE) ?? [];
    return data.map((p) => new Propietario(p));
  }

  obtenerPorId(id: string): Propietario | null {
    const data = this.obtenerTodos();
    return data.find((p) => p.id === id) ?? null;
  }

  guardar(propietario: Propietario): void {
    const lista = this.obtenerTodos();
    lista.push(propietario);
    this.storage.guardar(this.CLAVE, lista);
  }

  actualizar(propietario: Propietario): void {
    const lista = this.obtenerTodos();
    const index = lista.findIndex((p) => p.id === propietario.id);
    if (index !== -1) {
      lista[index] = propietario;
      this.storage.guardar(this.CLAVE, lista);
    }
  }

  eliminar(id: string): void {
    const lista = this.obtenerTodos().filter((p) => p.id !== id);
    this.storage.guardar(this.CLAVE, lista);
  }

  buscar(termino: string): Propietario[] {
    const lower = termino.toLowerCase();
    return this.obtenerTodos().filter(
      (p) =>
        p.nombres.toLowerCase().includes(lower) ||
        p.apellidos.toLowerCase().includes(lower) ||
        p.dni.toLowerCase().includes(lower) ||
        p.email.toLowerCase().includes(lower),
    );
  }
}
