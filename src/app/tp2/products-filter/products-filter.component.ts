import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { PRODUCTS } from './product.data';

@Component({
  selector: 'app-products-filter',
  standalone: true,
  templateUrl: './products-filter.component.html',
  styleUrl: './products-filter.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsFilterComponent {
  protected readonly products = signal(PRODUCTS);

  protected readonly search = signal('');
  protected readonly category = signal('All');

  protected readonly categories = computed(() => [
    'All',
    ...new Set(this.products().map((p) => p.category)),
  ]);

  protected readonly filteredProducts = computed(() => {
    const term = this.search().trim().toLowerCase();
    const category = this.category();
    return this.products().filter(
      (p) =>
        (category === 'All'  || p.category === category) &&
        p.name.toLowerCase().includes(term),
    );
  });

  protected reset(): void {
    this.search.set('');
    this.category.set('All');
  }
}