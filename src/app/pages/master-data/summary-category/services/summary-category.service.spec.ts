import { TestBed } from '@angular/core/testing';

import { SummaryCategoryService } from './summary-category.service';

describe('SummaryCategoryService', () => {
  let service: SummaryCategoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SummaryCategoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
