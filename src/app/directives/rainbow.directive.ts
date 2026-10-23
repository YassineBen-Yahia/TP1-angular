import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appRainbow]',
})
export class RainbowDirective {
  @HostBinding('style.color') color = '#000000';
  @HostBinding('style.borderColor') borderColor = '#000000';
}
