import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NeedReviewTabComponent } from './need-review-tab.component';

describe('NeedReviewTabComponent', () => {
  let component: NeedReviewTabComponent;
  let fixture: ComponentFixture<NeedReviewTabComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NeedReviewTabComponent]
    });
    fixture = TestBed.createComponent(NeedReviewTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
