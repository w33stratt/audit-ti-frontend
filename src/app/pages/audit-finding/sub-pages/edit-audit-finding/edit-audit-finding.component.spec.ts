import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditAuditFindingComponent } from './edit-audit-finding.component';

describe('EditAuditFindingComponent', () => {
  let component: EditAuditFindingComponent;
  let fixture: ComponentFixture<EditAuditFindingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EditAuditFindingComponent]
    });
    fixture = TestBed.createComponent(EditAuditFindingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
