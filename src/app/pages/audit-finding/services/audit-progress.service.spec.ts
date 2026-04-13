import { TestBed } from '@angular/core/testing';

import { AuditProgressService } from './audit-progress.service';

describe('AuditProgressService', () => {
  let service: AuditProgressService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuditProgressService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
