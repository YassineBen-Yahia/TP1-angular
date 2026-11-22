import { NgModule } from "@angular/core";
import { RouterModule, Route } from "@angular/router";
import { FrontComponent } from "./templates/front/front.component";
import { CustomPreloadingStrategy } from "./preloading-strategies/custom-preloading.strategy";

const routes: Route[] = [
  {
    path: "login",
    loadComponent: () =>
      import("./auth/login/login.component").then((m) => m.LoginComponent),
  },
  {
    path: "rh",
    loadComponent: () =>
      import("./optimizationPattern/rh/rh.component").then((m) => m.RhComponent),
  },
  {
    // Cœur métier : chargé en lazy MAIS préchargé en arrière-plan
    path: "cv",
    data: { preload: true },
    loadChildren: () => import("./cv/cv.routes").then((m) => m.CV_ROUTES),
  },
  {
    path: "",
    component: FrontComponent,
    children: [
      {
        path: "todo",
        loadComponent: () =>
          import("./todo/todo/todo.component").then((m) => m.TodoComponent),
      },
      {
        path: "products",
        loadComponent: () =>
          import("./tp2/products-filter/products-filter.component").then(
            (m) => m.ProductsFilterComponent
          ),
      },
      {
        path: "ttc",
        loadComponent: () =>
          import("./ttc/ttc.component").then((m) => m.TtcComponent),
      },
      {
        path: "currency",
        loadComponent: () =>
          import("./tp2/currency-selector/country-currency-selector.component").then(
            (m) => m.CountryCurrencySelectorComponent
          ),
      },
      {
        path: "word",
        loadComponent: () =>
          import("./directives/mini-word/mini-word.component").then(
            (m) => m.MiniWordComponent
          ),
      },
    ],
  },
  {
    path: "admin",
    loadComponent: () =>
      import("./templates/admin/admin.component").then((m) => m.AdminComponent),
    children: [
      {
        path: "color",
        loadComponent: () =>
          import("./components/color/color.component").then((m) => m.ColorComponent),
      },
    ],
  },
  {
    path: "**",
    loadComponent: () =>
      import("./components/nf404/nf404.component").then((m) => m.NF404Component),
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      preloadingStrategy: CustomPreloadingStrategy,
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
