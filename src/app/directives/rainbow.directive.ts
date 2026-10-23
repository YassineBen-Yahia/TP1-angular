import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: 'input[appRainbow]',
})
export class RainbowDirective {
  @HostBinding('style.color') color = '#000000';
  @HostBinding('style.borderColor') borderColor = '#000000';

  private genererCouleurAleatoire(): string {
    const nombre = Math.floor(Math.random() * 0xffffff);
    return '#' + nombre.toString(16).padStart(6, '0');
  }

  @HostListener('keyup') onKeyUp() {
    const couleur = this.genererCouleurAleatoire();
    this.color = couleur;
    this.borderColor = couleur;
  }
}
