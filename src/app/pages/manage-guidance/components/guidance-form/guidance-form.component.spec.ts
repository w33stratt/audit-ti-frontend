import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuidanceFormComponent } from './guidance-form.component';

describe('GuidanceFormComponent', () => {
  let component: GuidanceFormComponent;
  let fixture: ComponentFixture<GuidanceFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GuidanceFormComponent]
    });
    fixture = TestBed.createComponent(GuidanceFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
