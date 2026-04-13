import { TestBed } from '@angular/core/testing';

import { TemporaryFindingService } from './temporary-finding.service';

describe('TemporaryFindingService', () => {
  let service: TemporaryFindingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TemporaryFindingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
