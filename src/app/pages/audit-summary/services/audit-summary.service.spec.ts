import { TestBed } from '@angular/core/testing';

import { AuditSummaryService } from './audit-summary.service';

describe('AuditSummaryService', () => {
  let service: AuditSummaryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuditSummaryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
