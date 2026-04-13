import { TestBed } from '@angular/core/testing';

import { AuditFindingTemporaryService } from './audit-finding-temporary.service';

describe('AuditFindingTemporaryService', () => {
  let service: AuditFindingTemporaryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuditFindingTemporaryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
