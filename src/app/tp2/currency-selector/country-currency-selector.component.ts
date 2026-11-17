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

  // Pays sélectionné
  readonly selectedCountry = signal<Country>(countries[0]);

  // Monnaies du pays sélectionné
  readonly currencies = computed(() => this.selectedCountry().acceptedCurrencies);

  // Garde l'ancienne monnaie si le nouveau pays l'accepte, sinon la première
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
