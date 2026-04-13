import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemporaryFindingFormComponent } from './temporary-finding-form.component';

describe('TemporaryFindingFormComponent', () => {
  let component: TemporaryFindingFormComponent;
  let fixture: ComponentFixture<TemporaryFindingFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TemporaryFindingFormComponent]
    });
    fixture = TestBed.createComponent(TemporaryFindingFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
