import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appRainbow]',
})
export class RainbowDirective {
  @HostBinding('style.color') color = '#000000';
  @HostBinding('style.borderColor') borderColor = '#000000';

  private genererCouleurAleatoire(): string {
    const nombre = Math.floor(Math.random() * 0xffffff);
    return '#' + nombre.toString(16).padStart(6, '0');
  }
}
