import { TestBed } from '@angular/core/testing';

import { SummaryNumberService } from './summary-number.service';

describe('SummaryNumberService', () => {
  let service: SummaryNumberService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SummaryNumberService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
