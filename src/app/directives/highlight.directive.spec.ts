
import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { HighlightDirective } from './highlight.directive';

@Component({
  template: '<p appHighlight [in]="inColor" [out]="outColor">Original content</p>',
})
class HighlightHostComponent {
  inColor = 'green';
  outColor = 'purple';
}

describe('HighlightDirective', () => {
  let fixture: ComponentFixture<HighlightHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HighlightDirective, HighlightHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HighlightHostComponent);
    fixture.detectChanges();
  });

  it('changes only its bound colour when the pointer enters and leaves', () => {
    const element = fixture.debugElement.query(By.css('p')).nativeElement as HTMLParagraphElement;

    expect(element.textContent?.trim()).toBe('Original content');
    expect(element.style.backgroundColor).toBe('purple');

    element.dispatchEvent(new Event('mouseenter'));
    fixture.detectChanges();

    expect(element.style.backgroundColor).toBe('green');
    expect(element.textContent?.trim()).toBe('Original content');

    element.dispatchEvent(new Event('mouseleave'));
    fixture.detectChanges();

    expect(element.style.backgroundColor).toBe('purple');
    expect(element.textContent?.trim()).toBe('Original content');
  });
});
