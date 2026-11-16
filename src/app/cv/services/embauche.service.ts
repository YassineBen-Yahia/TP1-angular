import { Injectable } from '@angular/core';
import { Cv } from '../model/cv';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmbaucheService {
  readonly embauchees$ = new BehaviorSubject<readonly Cv[]>([]);

  constructor() {}

  /**
   *
   * Retourne la liste des embauchees
   *
   * @returns CV[]
   *
   */
  getEmbauchees(): Cv[] {
    return [...this.embauchees$.value];
  }

  /**
   *
   * Embauche une personne si elle ne l'est pas encore
   * Sinon il retourne false
   *
   * @param cv : Cv
   * @returns boolean
   */
  embauche(cv: Cv): boolean {
    if (this.embauchees$.value.indexOf(cv) == -1) {
      this.embauchees$.next([...this.embauchees$.value, cv]);
      return true;
    }
    return false;
  }
}
