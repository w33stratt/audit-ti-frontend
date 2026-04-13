import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputSearchDropdownComponent } from './input-search-dropdown.component';

describe('InputSearchDropdownComponent', () => {
  let component: InputSearchDropdownComponent;
  let fixture: ComponentFixture<InputSearchDropdownComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InputSearchDropdownComponent]
    });
    fixture = TestBed.createComponent(InputSearchDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
