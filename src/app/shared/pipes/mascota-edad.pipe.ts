import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mascotaEdad',
  standalone: true,
})
export class MascotaEdadPipe implements PipeTransform {
  transform(value: Date | null): string {
    if (!value) return 'Edad desconocida';

    const fecha = new Date(value);
    const diferencia = Date.now() - fecha.getTime();
    const años = Math.floor(diferencia / (1000 * 60 * 60 * 24 * 365));
    const meses = Math.floor(diferencia / (1000 * 60 * 60 * 24 * 30));

    if (años >= 1) {
      return años === 1 ? '1 año' : `${años} años`;
    }

    return meses === 1 ? '1 mes' : `${meses} meses`;
  }
}
