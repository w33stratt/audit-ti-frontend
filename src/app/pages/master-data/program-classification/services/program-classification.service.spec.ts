import { TestBed } from '@angular/core/testing';

import { ProgramClassificationService } from './program-classification.service';

describe('ProgramClassificationService', () => {
  let service: ProgramClassificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProgramClassificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
