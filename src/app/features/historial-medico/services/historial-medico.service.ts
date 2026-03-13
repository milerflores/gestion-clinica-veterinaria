import { Injectable } from '@angular/core';
import { StorageService } from '../../../core/services/storage.service';
import { RegistroMedico } from '../../../core/models/registro-medico.model';

@Injectable({
  providedIn: 'root',
})
export class HistorialMedicoService {
  private readonly CLAVE = 'registros';

  constructor(private storage: StorageService) {}

  obtenerTodos(): RegistroMedico[] {
    const data = this.storage.obtener<RegistroMedico[]>(this.CLAVE) ?? [];
    return data.map((r) => new RegistroMedico(r));
  }

  obtenerPorId(id: string): RegistroMedico | null {
    return this.obtenerTodos().find((r) => r.id === id) ?? null;
  }

  obtenerPorMascota(mascotaId: string): RegistroMedico[] {
    return this.obtenerTodos()
      .filter((r) => r.mascotaId === mascotaId)
      .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
  }

  obtenerConSeguimientoPendiente(): RegistroMedico[] {
    return this.obtenerTodos().filter((r) => r.tieneSeguimientoPendiente());
  }

  guardar(registro: RegistroMedico): void {
    const lista = this.obtenerTodos();
    lista.push(registro);
    this.storage.guardar(this.CLAVE, lista);
  }

  actualizar(registro: RegistroMedico): void {
    const lista = this.obtenerTodos();
    const index = lista.findIndex((r) => r.id === registro.id);
    if (index !== -1) {
      lista[index] = registro;
      this.storage.guardar(this.CLAVE, lista);
    }
  }

  eliminar(id: string): void {
    const lista = this.obtenerTodos().filter((r) => r.id !== id);
    this.storage.guardar(this.CLAVE, lista);
  }
}
