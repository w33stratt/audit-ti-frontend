import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditFindingComponent } from './audit-finding.component';

describe('AuditFindingComponent', () => {
  let component: AuditFindingComponent;
  let fixture: ComponentFixture<AuditFindingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuditFindingComponent]
    });
    fixture = TestBed.createComponent(AuditFindingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
