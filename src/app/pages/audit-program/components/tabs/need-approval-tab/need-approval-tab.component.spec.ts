import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NeedApprovalTabComponent } from './need-approval-tab.component';

describe('NeedApprovalTabComponent', () => {
  let component: NeedApprovalTabComponent;
  let fixture: ComponentFixture<NeedApprovalTabComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NeedApprovalTabComponent]
    });
    fixture = TestBed.createComponent(NeedApprovalTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
