import { Directive, ElementRef, Input, OnInit } from '@angular/core';
import { Cita } from '../../core/models/cita.model';

@Directive({
  selector: '[appResaltarPronto]',
  standalone: true,
})
export class ResaltarProntoDirective implements OnInit {
  @Input('appResaltarPronto') cita!: Cita;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.aplicarEstilo();
  }

  private aplicarEstilo(): void {
    if (!this.cita) return;

    const citaInstancia = new Cita(this.cita);

    if (citaInstancia.esProxima()) {
      this.el.nativeElement.style.backgroundColor = '#fff4e6';
      this.el.nativeElement.style.borderLeft = '3px solid #f59e0b';
    }
  }
}
