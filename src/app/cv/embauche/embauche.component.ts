import { Component, ChangeDetectionStrategy } from '@angular/core';
import { EmbaucheService } from '../services/embauche.service';
import { ItemComponent } from '../item/item.component';

@Component({
    selector: 'app-embauche',
    templateUrl: './embauche.component.html',
    styleUrls: ['./embauche.component.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [ItemComponent]
})
export class EmbaucheComponent {
  readonly embauchees;

  constructor(embaucheService: EmbaucheService) {
    this.embauchees = embaucheService.embauchees;
  }
}
