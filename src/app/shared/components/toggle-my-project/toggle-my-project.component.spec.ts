import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToggleMyProjectComponent } from './toggle-my-project.component';

describe('ToggleMyProjectComponent', () => {
  let component: ToggleMyProjectComponent;
  let fixture: ComponentFixture<ToggleMyProjectComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ToggleMyProjectComponent]
    });
    fixture = TestBed.createComponent(ToggleMyProjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
