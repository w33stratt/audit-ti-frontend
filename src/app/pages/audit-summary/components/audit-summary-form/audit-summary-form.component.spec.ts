import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditSummaryFormComponent } from './audit-summary-form.component';

describe('AuditSummaryFormComponent', () => {
  let component: AuditSummaryFormComponent;
  let fixture: ComponentFixture<AuditSummaryFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuditSummaryFormComponent]
    });
    fixture = TestBed.createComponent(AuditSummaryFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
