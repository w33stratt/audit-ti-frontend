import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputSelectContentComponent } from './input-select-content.component';

describe('InputSelectContentComponent', () => {
  let component: InputSelectContentComponent;
  let fixture: ComponentFixture<InputSelectContentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InputSelectContentComponent]
    });
    fixture = TestBed.createComponent(InputSelectContentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
