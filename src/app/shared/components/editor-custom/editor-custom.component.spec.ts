import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditorCustomComponent } from './editor-custom.component';

describe('EditorCustomComponent', () => {
  let component: EditorCustomComponent;
  let fixture: ComponentFixture<EditorCustomComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EditorCustomComponent]
    });
    fixture = TestBed.createComponent(EditorCustomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
