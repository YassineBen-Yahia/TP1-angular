import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { Cv } from '../model/cv';

import { EmbaucheService } from './embauche.service';

describe('EmbaucheService', () => {
  let service: EmbaucheService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmbaucheService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('emits the hired CV through an immutable list', async () => {
    const cv = new Cv(1, 'Ada', 'Lovelace');
    const initialEmbauchees = await firstValueFrom(service.embauchees$);

    service.embauche(cv);
    const updatedEmbauchees = await firstValueFrom(service.embauchees$);

    expect(updatedEmbauchees).toEqual([cv]);
    expect(updatedEmbauchees).not.toBe(initialEmbauchees);
  });
});
