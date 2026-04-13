import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramSubclassificationComponent } from './program-subclassification.component';

describe('ProgramSubclassificationComponent', () => {
  let component: ProgramSubclassificationComponent;
  let fixture: ComponentFixture<ProgramSubclassificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProgramSubclassificationComponent]
    });
    fixture = TestBed.createComponent(ProgramSubclassificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
