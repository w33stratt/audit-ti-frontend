import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditSummaryComponent } from './audit-summary.component';

describe('AuditSummaryComponent', () => {
  let component: AuditSummaryComponent;
  let fixture: ComponentFixture<AuditSummaryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuditSummaryComponent]
    });
    fixture = TestBed.createComponent(AuditSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
