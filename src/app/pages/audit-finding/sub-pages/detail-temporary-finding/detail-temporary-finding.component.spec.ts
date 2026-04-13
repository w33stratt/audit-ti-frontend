import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailTemporaryFindingComponent } from './detail-temporary-finding.component';

describe('DetailTemporaryFindingComponent', () => {
  let component: DetailTemporaryFindingComponent;
  let fixture: ComponentFixture<DetailTemporaryFindingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DetailTemporaryFindingComponent]
    });
    fixture = TestBed.createComponent(DetailTemporaryFindingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
