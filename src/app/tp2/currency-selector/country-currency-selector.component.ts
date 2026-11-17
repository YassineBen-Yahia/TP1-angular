import { ChangeDetectionStrategy, Component, computed, linkedSignal, signal } from '@angular/core';
import { countries } from '../data/countries';
import { Country } from '../model/country.interface';

@Component({
  selector: 'app-country-currency-selector',
  imports: [],
  standalone: true,
  templateUrl: './country-currency-selector.component.html',
  styleUrl: './country-currency-selector.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountryCurrencySelectorComponent {
  readonly countries = signal<Country[]>(countries);

  // Pays sélectionné (le premier au départ)
  readonly selectedCountry = signal<Country>(countries[0]);

  // Monnaies du pays sélectionné : se recalcule à chaque changement de pays
  readonly currencies = computed(() => this.selectedCountry().acceptedCurrencies);

  // Monnaie sélectionnée : liée au pays.
  // Quand le pays change, on garde l'ancienne monnaie si elle existe dans le
  // nouveau pays, sinon on prend la première.
  readonly selectedCurrency = linkedSignal<Country, string>({
    source: this.selectedCountry,
    computation: (country, previous) =>
      previous && country.acceptedCurrencies.includes(previous.value)
        ? previous.value
        : country.acceptedCurrencies[0],
  });

  onCountryChange(event: Event): void {
    const name = (event.target as HTMLSelectElement).value;
    const country = this.countries().find((c) => c.name === name);
    if (country) {
      this.selectedCountry.set(country);
    }
  }

  onCurrencyChange(event: Event): void {
    this.selectedCurrency.set((event.target as HTMLSelectElement).value);
  }
}
