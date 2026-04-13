import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditGuidanceComponent } from './edit-guidance.component';

describe('EditGuidanceComponent', () => {
  let component: EditGuidanceComponent;
  let fixture: ComponentFixture<EditGuidanceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EditGuidanceComponent]
    });
    fixture = TestBed.createComponent(EditGuidanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
