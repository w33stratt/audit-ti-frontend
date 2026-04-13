import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditTemporaryFindingComponent } from './edit-temporary-finding.component';

describe('EditTemporaryFindingComponent', () => {
  let component: EditTemporaryFindingComponent;
  let fixture: ComponentFixture<EditTemporaryFindingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EditTemporaryFindingComponent]
    });
    fixture = TestBed.createComponent(EditTemporaryFindingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
