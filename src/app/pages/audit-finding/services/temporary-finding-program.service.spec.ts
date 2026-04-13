import { TestBed } from '@angular/core/testing';

import { TemporaryFindingProgramService } from './temporary-finding-program.service';

describe('TemporaryFindingProgramService', () => {
  let service: TemporaryFindingProgramService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TemporaryFindingProgramService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
