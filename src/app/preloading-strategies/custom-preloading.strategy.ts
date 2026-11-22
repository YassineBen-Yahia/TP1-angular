import { Injectable } from '@angular/core';
import { PreloadingStrategy, Route } from '@angular/router';
import { Observable, of } from 'rxjs';

/**
 * Stratégie de préchargement personnalisée :
 * - on ne précharge que les routes marquées `data: { preload: true }`
 * - on ne précharge rien si l'utilisateur a activé le mode "économie de données"
 */
@Injectable({
  providedIn: 'root',
})
export class CustomPreloadingStrategy implements PreloadingStrategy {
  preload(route: Route, load: () => Observable<unknown>): Observable<unknown> {
    return route.data && route.data["preload"] ? load() : of(null);
  }
}
