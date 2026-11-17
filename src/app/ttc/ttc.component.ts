import { Component, computed, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RainbowInputDirective } from '../directives/rainbow-input.directive';

@Component({
  imports: [FormsModule, CurrencyPipe, RainbowInputDirective],
  selector: 'app-ttc',
  styleUrl: './ttc.component.css',
  templateUrl: './ttc.component.html',
})
export class TtcComponent {
  readonly prixHt = signal(0);
  readonly quantite = signal(1);
  readonly tva = signal(18);

  readonly prixUnitaireTtc = computed(
    () => this.prixHt() * (1 + this.tva() / 100)
  );

  readonly tauxRemise = computed(() => {
    const quantite = this.quantite();
    if (quantite > 15) return 0.3;
    if (quantite > 10) return 0.2;
    return 0;
  });

  readonly remise = computed(
    () => this.prixUnitaireTtc() * this.quantite() * this.tauxRemise()
  );

  readonly prixTotalTtc = computed(
    () => this.prixUnitaireTtc() * this.quantite() - this.remise()
  );
}
