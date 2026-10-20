import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-color-ut',
    templateUrl: './color-ut.component.html',
    styleUrls: ['./color-ut.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
<<<<<<< HEAD
=======
    standalone: false
>>>>>>> e228cbfe34b75d5bf12729e54a5eaf31816a6c35
})
export class ColorUtComponent {
  divColor = 'red';

  /**
   * It change the div backgound color
   *
   * @param newColor: string
   */
  changeColor(newColor: string) {
    this.divColor = newColor;
  }
}
