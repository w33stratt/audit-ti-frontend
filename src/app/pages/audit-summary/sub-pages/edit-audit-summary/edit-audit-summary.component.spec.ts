import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditAuditSummaryComponent } from './edit-audit-summary.component';

describe('EditAuditSummaryComponent', () => {
  let component: EditAuditSummaryComponent;
  let fixture: ComponentFixture<EditAuditSummaryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EditAuditSummaryComponent]
    });
    fixture = TestBed.createComponent(EditAuditSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
