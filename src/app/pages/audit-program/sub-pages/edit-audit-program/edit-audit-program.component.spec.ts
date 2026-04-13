import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditAuditProgramComponent } from './edit-audit-program.component';

describe('EditAuditProgramComponent', () => {
  let component: EditAuditProgramComponent;
  let fixture: ComponentFixture<EditAuditProgramComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EditAuditProgramComponent]
    });
    fixture = TestBed.createComponent(EditAuditProgramComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
