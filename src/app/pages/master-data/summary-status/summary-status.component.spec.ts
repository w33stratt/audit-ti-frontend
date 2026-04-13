import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SummaryStatusComponent } from './summary-status.component';

describe('SummaryStatusComponent', () => {
  let component: SummaryStatusComponent;
  let fixture: ComponentFixture<SummaryStatusComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SummaryStatusComponent]
    });
    fixture = TestBed.createComponent(SummaryStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
