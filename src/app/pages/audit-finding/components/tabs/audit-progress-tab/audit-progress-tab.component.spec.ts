import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditProgressTabComponent } from './audit-progress-tab.component';

describe('AuditProgressTabComponent', () => {
  let component: AuditProgressTabComponent;
  let fixture: ComponentFixture<AuditProgressTabComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuditProgressTabComponent]
    });
    fixture = TestBed.createComponent(AuditProgressTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
