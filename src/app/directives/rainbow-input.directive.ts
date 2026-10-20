import { Directive, HostBinding, HostListener, signal } from '@angular/core';

@Directive({
  selector: 'input[rainbowInput]',
})
export class RainbowInputDirective {
  private readonly currentColor = signal(this.createRandomColor());

  @HostBinding('style.color')
  get textColor(): string {
    return this.currentColor();
  }

  @HostBinding('style.border-color')
  get borderColor(): string {
    return this.currentColor();
  }

  @HostListener('keyup')
  updateColor(): void {
    this.currentColor.set(this.createRandomColor());
  }

  private createRandomColor(): string {
    const channel = () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0');

    return `#${channel()}${channel()}${channel()}`.toUpperCase();
  }
}
