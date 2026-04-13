import { TestBed } from '@angular/core/testing';

import { AuditNumberService } from './audit-number.service';

describe('AuditNumberService', () => {
  let service: AuditNumberService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuditNumberService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
