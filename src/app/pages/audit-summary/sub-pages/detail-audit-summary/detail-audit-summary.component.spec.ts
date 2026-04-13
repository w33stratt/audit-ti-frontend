import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailAuditSummaryComponent } from './detail-audit-summary.component';

describe('DetailAuditSummaryComponent', () => {
  let component: DetailAuditSummaryComponent;
  let fixture: ComponentFixture<DetailAuditSummaryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DetailAuditSummaryComponent]
    });
    fixture = TestBed.createComponent(DetailAuditSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
