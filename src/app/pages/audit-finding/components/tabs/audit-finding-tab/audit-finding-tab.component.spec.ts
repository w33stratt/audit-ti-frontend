import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditFindingTabComponent } from './audit-finding-tab.component';

describe('AuditFindingTabComponent', () => {
  let component: AuditFindingTabComponent;
  let fixture: ComponentFixture<AuditFindingTabComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuditFindingTabComponent]
    });
    fixture = TestBed.createComponent(AuditFindingTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
