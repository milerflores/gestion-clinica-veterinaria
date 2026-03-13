import { Directive, Input, OnInit, TemplateRef, ViewContainerRef } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { RolUsuario } from '../../core/models/usuario.class';

@Directive({
  selector: '[appRoleAccess]',
  standalone: true,
})
export class RoleAccessDirective implements OnInit {
  @Input('appRoleAccess') rolRequerido!: RolUsuario | string;

  constructor(
    private template: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.verificarAcceso();
  }

  private verificarAcceso(): void {
    const rolActual = this.authService.getRol();

    if (rolActual === this.rolRequerido) {
      this.viewContainer.createEmbeddedView(this.template);
    } else {
      this.viewContainer.clear();
    }
  }
}
