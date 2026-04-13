import { TestBed } from '@angular/core/testing';

import { ProgramSubclassificationService } from './program-subclassification.service';

describe('ProgramSubclassificationService', () => {
  let service: ProgramSubclassificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProgramSubclassificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
