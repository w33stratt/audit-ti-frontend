import { TestBed } from '@angular/core/testing';

import { ProgressMediaService } from './progress-media.service';

describe('ProgressMediaService', () => {
  let service: ProgressMediaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProgressMediaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
