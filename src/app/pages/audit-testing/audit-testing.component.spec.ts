import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditTestingComponent } from './audit-testing.component';

describe('AuditTestingComponent', () => {
  let component: AuditTestingComponent;
  let fixture: ComponentFixture<AuditTestingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuditTestingComponent]
    });
    fixture = TestBed.createComponent(AuditTestingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
