import { TestBed } from '@angular/core/testing';

import { SummaryStatusService } from './summary-status.service';

describe('SummaryStatusService', () => {
  let service: SummaryStatusService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SummaryStatusService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
