import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export type AlertType = 'success' | 'warning' | 'danger' | 'info';

@Component({
  selector: 'app-alert-banner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="alert d-flex align-items-center justify-content-between"
      [ngClass]="'alert-' + tipo"
      *ngIf="visible"
    >
      <div class="d-flex align-items-center gap-2">
        <span>{{ getIcono() }}</span>
        <span>{{ mensaje }}</span>
      </div>

      <div class="d-flex align-items-center gap-2">
        <button
          *ngIf="textoCTA"
          class="btn btn-sm"
          [ngClass]="getBotonClase()"
          (click)="ctaClick.emit()"
        >
          {{ textoCTA }}
        </button>
        <button type="button" class="btn-close" (click)="cerrar()"></button>
      </div>
    </div>
  `,
})
export class AlertBannerComponent {
  @Input() mensaje: string = '';
  @Input() tipo: AlertType = 'info';
  @Input() visible: boolean = true;
  @Input() textoCTA: string = '';

  @Output() ctaClick = new EventEmitter<void>();
  @Output() cerrado = new EventEmitter<void>();

  cerrar(): void {
    this.visible = false;
    this.cerrado.emit();
  }

  getIcono(): string {
    const iconos: Record<AlertType, string> = {
      success: '✅',
      warning: '⚠️',
      danger: '❌',
      info: 'ℹ️',
    };
    return iconos[this.tipo];
  }

  getBotonClase(): string {
    const clases: Record<AlertType, string> = {
      success: 'btn-success',
      warning: 'btn-warning',
      danger: 'btn-danger',
      info: 'btn-info',
    };
    return clases[this.tipo];
  }
}
