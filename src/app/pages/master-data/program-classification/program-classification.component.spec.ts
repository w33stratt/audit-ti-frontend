import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramClassificationComponent } from './program-classification.component';

describe('ProgramClassificationComponent', () => {
  let component: ProgramClassificationComponent;
  let fixture: ComponentFixture<ProgramClassificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProgramClassificationComponent]
    });
    fixture = TestBed.createComponent(ProgramClassificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
