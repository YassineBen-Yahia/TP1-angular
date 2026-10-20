import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RainbowInputDirective } from './rainbow-input.directive';

@Component({
  template: '<input rainbowInput>',
  imports: [RainbowInputDirective],
})
class HostComponent {}

describe('RainbowInputDirective', () => {
  let fixture: ComponentFixture<HostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('changes both text and border colour when the user types', () => {
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const initialColour = input.style.color;

    input.dispatchEvent(new KeyboardEvent('keyup'));
    fixture.detectChanges();

    expect(input.style.color).toMatch(/^#[0-9A-F]{6}$/);
    expect(input.style.borderColor).toBe(input.style.color);
    expect(input.style.color).not.toBe(initialColour);
  });
});
