import { Injectable } from '@angular/core';
import { StorageService } from '../../../core/services/storage.service';
import { Cita, EstadoCita } from '../../../core/models/cita.model';

@Injectable({
  providedIn: 'root',
})
export class CitasService {
  private readonly CLAVE = 'citas';

  constructor(private storage: StorageService) {}

  obtenerTodas(): Cita[] {
    const data = this.storage.obtener<Cita[]>(this.CLAVE) ?? [];
    return data.map((c) => new Cita(c));
  }

  obtenerPorId(id: string): Cita | null {
    return this.obtenerTodas().find((c) => c.id === id) ?? null;
  }

  obtenerPorMascota(mascotaId: string): Cita[] {
    return this.obtenerTodas().filter((c) => c.mascotaId === mascotaId);
  }

  obtenerPorVeterinario(veterinarioId: string): Cita[] {
    return this.obtenerTodas().filter((c) => c.veterinarioId === veterinarioId);
  }

  obtenerPorFecha(fecha: Date): Cita[] {
    const fechaStr = new Date(fecha).toDateString();
    return this.obtenerTodas().filter((c) => new Date(c.fecha).toDateString() === fechaStr);
  }

  guardar(cita: Cita): void {
    const lista = this.obtenerTodas();
    lista.push(cita);
    this.storage.guardar(this.CLAVE, lista);
  }

  actualizar(cita: Cita): void {
    const lista = this.obtenerTodas();
    const index = lista.findIndex((c) => c.id === cita.id);
    if (index !== -1) {
      lista[index] = cita;
      this.storage.guardar(this.CLAVE, lista);
    }
  }

  cambiarEstado(id: string, estado: EstadoCita): void {
    const lista = this.obtenerTodas();
    const index = lista.findIndex((c) => c.id === id);
    if (index !== -1) {
      lista[index].estado = estado;
      this.storage.guardar(this.CLAVE, lista);
    }
  }

  eliminar(id: string): void {
    const lista = this.obtenerTodas().filter((c) => c.id !== id);
    this.storage.guardar(this.CLAVE, lista);
  }
}
