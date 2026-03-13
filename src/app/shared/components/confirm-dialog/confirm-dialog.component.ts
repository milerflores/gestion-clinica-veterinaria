import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal fade show d-block" style="background:rgba(0,0,0,.5);" *ngIf="visible">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ titulo }}</h5>
          </div>

          <div class="modal-body">
            <p>{{ mensaje }}</p>
          </div>

          <div class="modal-footer">
            <button class="btn btn-secondary" (click)="onCancelar()">Cancelar</button>
            <button class="btn btn-danger" (click)="onConfirmar()">{{ textoConfirmar }}</button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ConfirmDialogComponent {
  @Input() visible: boolean = false;
  @Input() titulo: string = '¿Estás seguro?';
  @Input() mensaje: string = 'Esta acción no se puede deshacer.';
  @Input() textoConfirmar: string = 'Sí, eliminar';

  @Output() confirmado = new EventEmitter<void>();
  @Output() cancelado = new EventEmitter<void>();

  onConfirmar(): void {
    this.confirmado.emit();
  }

  onCancelar(): void {
    this.cancelado.emit();
  }
}
