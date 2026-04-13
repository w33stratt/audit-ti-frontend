import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAuditFindingComponent } from './create-audit-finding.component';

describe('CreateAuditFindingComponent', () => {
  let component: CreateAuditFindingComponent;
  let fixture: ComponentFixture<CreateAuditFindingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreateAuditFindingComponent]
    });
    fixture = TestBed.createComponent(CreateAuditFindingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
