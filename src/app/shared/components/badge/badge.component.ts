import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type BadgeType = 'success' | 'warning' | 'danger' | 'info' | 'secondary';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="badge " [ngClass]="getClase()">
      {{ texto }}
    </span>
  `,
})
export class BadgeComponent {
  @Input() texto: string = '';
  @Input() tipo: BadgeType = 'secondary';

  getClase(): string {
    const clases: Record<BadgeType, string> = {
      success: 'bg-primary',
      warning: 'bg-warning text-dark',
      danger: 'bg-danger',
      info: 'bg-info text-dark',
      secondary: 'bg-secondary',
    };
    return clases[this.tipo];
  }
}
