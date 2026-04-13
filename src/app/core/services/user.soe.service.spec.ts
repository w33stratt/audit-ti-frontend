import { TestBed } from '@angular/core/testing';

import { UserSoeService } from './user.soe.service';

describe('UserSoeService', () => {
  let service: UserSoeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserSoeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
