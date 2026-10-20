import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FromOfComponent } from './from-of.component';

describe('FromOfComponent', () => {
  let component: FromOfComponent;
  let fixture: ComponentFixture<FromOfComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
<<<<<<< HEAD
    imports: [FromOfComponent]
=======
    declarations: [FromOfComponent]
>>>>>>> e228cbfe34b75d5bf12729e54a5eaf31816a6c35
});
    fixture = TestBed.createComponent(FromOfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
