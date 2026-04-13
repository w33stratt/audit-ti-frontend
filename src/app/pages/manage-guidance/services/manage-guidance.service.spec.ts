import { TestBed } from '@angular/core/testing';

import { ManageGuidanceService } from './manage-guidance.service';

describe('ManageGuidanceService', () => {
  let service: ManageGuidanceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ManageGuidanceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
