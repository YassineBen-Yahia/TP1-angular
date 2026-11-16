import { ProductsComponent } from './products.component';
import { ProductService } from './services/product.service';
import { ProductApiResponse } from './dto/product-api-response.dto';
import { of } from 'rxjs';

const product = (id: number) => ({
  id,
  title: `Product ${id}`,
  description: '',
  price: 10,
  discountPercentage: 0,
  rating: 5,
  stock: 1,
  brand: 'Brand',
  category: 'Category',
  thumbnail: '',
  images: [],
});

describe('ProductsComponent', () => {
  let getProducts: jasmine.Spy;

  beforeEach(() => {
    getProducts = jasmine.createSpy('getProducts');
  });

  it('loads twelve products initially then appends the next page on request', () => {
    const firstPage: ProductApiResponse = {
      products: Array.from({ length: 12 }, (_, index) => product(index + 1)),
      total: 24,
      skip: 0,
      limit: 12,
    };
    const secondPage: ProductApiResponse = {
      products: Array.from({ length: 12 }, (_, index) => product(index + 13)),
      total: 24,
      skip: 12,
      limit: 12,
    };
    getProducts.and.returnValues(of(firstPage), of(secondPage));
    const component = new ProductsComponent({ getProducts } as unknown as ProductService);
    const received: number[] = [];

    component.products$.subscribe((products) => received.push(products.length));
    component.loadMore();

    expect(getProducts.calls.allArgs()).toEqual([
      [{ limit: 12, skip: 0 }],
      [{ limit: 12, skip: 12 }],
    ]);
    expect(received).toEqual([12, 24]);
  });

  it('does not call the API again after the final page', () => {
    const finalPage: ProductApiResponse = {
      products: Array.from({ length: 12 }, (_, index) => product(index + 1)),
      total: 12,
      skip: 0,
      limit: 12,
    };
    getProducts.and.returnValue(of(finalPage));
    const component = new ProductsComponent({ getProducts } as unknown as ProductService);

    component.products$.subscribe();
    component.loadMore();

    expect(getProducts).toHaveBeenCalledTimes(1);
  });
});
