import { Route } from '@angular/router';
import { AuthGuard } from '../auth/guards/auth.guard';

export const CV_ROUTES: Route[] = [
  {
    path: '',
    loadComponent: () => import('./cv/cv.component').then((m) => m.CvComponent),
  },
  {
    path: 'add',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./add-cv/add-cv.component').then((m) => m.AddCvComponent),
  },
  {
    path: 'autocomplete',
    loadComponent: () =>
      import('./autocomplete/autocomplete.component').then(
        (m) => m.AutocompleteComponent
      ),
    children: [
      {
        path: ':id',
        loadComponent: () =>
          import('./details-cv/details-cv.component').then(
            (m) => m.DetailsCvComponent
          ),
      },
    ],
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./details-cv/details-cv.component').then(
        (m) => m.DetailsCvComponent
      ),
  },
];
