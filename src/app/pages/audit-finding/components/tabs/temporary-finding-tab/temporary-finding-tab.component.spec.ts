import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemporaryFindingTabComponent } from './temporary-finding-tab.component';

describe('TemporaryFindingTabComponent', () => {
  let component: TemporaryFindingTabComponent;
  let fixture: ComponentFixture<TemporaryFindingTabComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TemporaryFindingTabComponent]
    });
    fixture = TestBed.createComponent(TemporaryFindingTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
