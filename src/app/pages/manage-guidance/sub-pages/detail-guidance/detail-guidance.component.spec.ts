import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailGuidanceComponent } from './detail-guidance.component';

describe('DetailGuidanceComponent', () => {
  let component: DetailGuidanceComponent;
  let fixture: ComponentFixture<DetailGuidanceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DetailGuidanceComponent]
    });
    fixture = TestBed.createComponent(DetailGuidanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
