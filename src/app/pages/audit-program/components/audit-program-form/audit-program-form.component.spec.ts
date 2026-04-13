import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditProgramFormComponent } from './audit-program-form.component';

describe('AuditProgramFormComponent', () => {
  let component: AuditProgramFormComponent;
  let fixture: ComponentFixture<AuditProgramFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuditProgramFormComponent]
    });
    fixture = TestBed.createComponent(AuditProgramFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
