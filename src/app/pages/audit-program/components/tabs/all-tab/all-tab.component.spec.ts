import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllTabComponent } from './all-tab.component';

describe('AllTabComponent', () => {
  let component: AllTabComponent;
  let fixture: ComponentFixture<AllTabComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AllTabComponent]
    });
    fixture = TestBed.createComponent(AllTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
