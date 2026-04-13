import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAuditSummaryComponent } from './create-audit-summary.component';

describe('CreateAuditSummaryComponent', () => {
  let component: CreateAuditSummaryComponent;
  let fixture: ComponentFixture<CreateAuditSummaryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreateAuditSummaryComponent]
    });
    fixture = TestBed.createComponent(CreateAuditSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
