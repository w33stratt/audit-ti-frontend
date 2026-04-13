import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageGuidanceComponent } from './manage-guidance.component';

describe('ManageGuidanceComponent', () => {
  let component: ManageGuidanceComponent;
  let fixture: ComponentFixture<ManageGuidanceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ManageGuidanceComponent]
    });
    fixture = TestBed.createComponent(ManageGuidanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
