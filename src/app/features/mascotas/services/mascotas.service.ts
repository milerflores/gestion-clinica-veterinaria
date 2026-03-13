import { Injectable } from '@angular/core';
import { StorageService } from '../../../core/services/storage.service';
import { Mascota } from '../../../core/models/mascota.model';

@Injectable({
  providedIn: 'root',
})
export class MascotasService {
  private readonly CLAVE = 'mascotas';

  constructor(private storage: StorageService) {}

  obtenerTodas(): Mascota[] {
    const data = this.storage.obtener<Mascota[]>(this.CLAVE) ?? [];
    return data.map((m) => new Mascota(m));
  }

  obtenerPorId(id: string): Mascota | null {
    return this.obtenerTodas().find((m) => m.id === id) ?? null;
  }

  obtenerPorPropietario(propietarioId: string): Mascota[] {
    return this.obtenerTodas().filter((m) => m.propietarioId === propietarioId);
  }

  guardar(mascota: Mascota): void {
    const lista = this.obtenerTodas();
    lista.push(mascota);
    this.storage.guardar(this.CLAVE, lista);
  }

  actualizar(mascota: Mascota): void {
    const lista = this.obtenerTodas();
    const index = lista.findIndex((m) => m.id === mascota.id);
    if (index !== -1) {
      lista[index] = mascota;
      this.storage.guardar(this.CLAVE, lista);
    }
  }

  eliminar(id: string): void {
    const lista = this.obtenerTodas().filter((m) => m.id !== id);
    this.storage.guardar(this.CLAVE, lista);
  }

  buscar(termino: string): Mascota[] {
    const lower = termino.toLowerCase();
    return this.obtenerTodas().filter(
      (m) =>
        m.nombre.toLowerCase().includes(lower) ||
        m.raza.toLowerCase().includes(lower) ||
        m.especie.toLowerCase().includes(lower),
    );
  }
}
