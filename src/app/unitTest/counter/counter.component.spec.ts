import { ComponentFixture, TestBed } from "@angular/core/testing";
import { CounterComponent } from "./counter.component";

fdescribe("CounterComponent", () => {
  let component: CounterComponent;
  let fixture: ComponentFixture<CounterComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
<<<<<<< HEAD
    imports: [CounterComponent],
=======
    declarations: [CounterComponent],
>>>>>>> e228cbfe34b75d5bf12729e54a5eaf31816a6c35
}).compileComponents();
    fixture = TestBed.createComponent(CounterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("CounterComponent exist", () => {
    expect(component).toBeTruthy();
  });
});
