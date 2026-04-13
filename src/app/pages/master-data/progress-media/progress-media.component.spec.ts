import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgressMediaComponent } from './progress-media.component';

describe('ProgressMediaComponent', () => {
  let component: ProgressMediaComponent;
  let fixture: ComponentFixture<ProgressMediaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProgressMediaComponent]
    });
    fixture = TestBed.createComponent(ProgressMediaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
