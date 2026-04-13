import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateGuidanceComponent } from './create-guidance.component';

describe('CreateGuidanceComponent', () => {
  let component: CreateGuidanceComponent;
  let fixture: ComponentFixture<CreateGuidanceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreateGuidanceComponent]
    });
    fixture = TestBed.createComponent(CreateGuidanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
