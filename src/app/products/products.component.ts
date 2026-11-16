import { Component } from "@angular/core";
import {
  BehaviorSubject,
  Observable,
  concatMap,
  map,
  takeWhile,
  scan,
} from "rxjs";
import { Product } from "./dto/product.dto";
import { ProductService } from "./services/product.service";
import { Settings } from "./dto/product-settings.dto";

@Component({
  selector: "app-products",
  templateUrl: "./products.component.html",
  styleUrls: ["./products.component.css"],
})
export class ProductsComponent {
  /* Todo : Faire le nécessaire pour créer le flux des produits à afficher */
  /* Tips : vous pouvez voir les différents imports non utilisés et vous en inspirer */
  private readonly pageSize = 12;
  private readonly settings$ = new BehaviorSubject<Settings>({
    limit: this.pageSize,
    skip: 0,
  });
  products$: Observable<Product[]>;

  constructor(private readonly productService: ProductService) {
    this.products$ = this.settings$.pipe(
      concatMap((settings) => this.productService.getProducts(settings)),
      takeWhile(
        (response) => response.skip + response.products.length < response.total,
        true,
      ),
      map((response) => response.products),
      scan((allProducts, page) => [...allProducts, ...page], [] as Product[]),
    );
  }

  loadMore(): void {
    const { limit, skip } = this.settings$.value;
    this.settings$.next({ limit, skip: skip + limit });
  }
}
