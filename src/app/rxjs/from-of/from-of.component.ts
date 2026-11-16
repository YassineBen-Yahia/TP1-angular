import { Component } from '@angular/core';
import { from, of } from 'rxjs';

@Component({
  selector: 'app-from-of',
  templateUrl: './from-of.component.html',
  styleUrls: ['./from-of.component.css'],
})
export class FromOfComponent {
  readonly data = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  readonly from$ = from(this.data);
  readonly of$ = of(this.data);
}
