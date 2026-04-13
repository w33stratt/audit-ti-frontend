import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditFindingFormComponent } from '../audit-finding-form/audit-finding-form.component';

describe('AuditFindingFormComponent', () => {
  let component: AuditFindingFormComponent;
  let fixture: ComponentFixture<AuditFindingFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuditFindingFormComponent]
    });
    fixture = TestBed.createComponent(AuditFindingFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
