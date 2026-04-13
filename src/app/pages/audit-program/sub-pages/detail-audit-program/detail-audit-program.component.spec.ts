import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailAuditProgramComponent } from './detail-audit-program.component';

describe('DetailAuditProgramComponent', () => {
  let component: DetailAuditProgramComponent;
  let fixture: ComponentFixture<DetailAuditProgramComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DetailAuditProgramComponent]
    });
    fixture = TestBed.createComponent(DetailAuditProgramComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
