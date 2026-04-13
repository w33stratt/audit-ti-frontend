import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailAuditFindingComponent } from './detail-audit-finding.component';

describe('DetailAuditFindingComponent', () => {
  let component: DetailAuditFindingComponent;
  let fixture: ComponentFixture<DetailAuditFindingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DetailAuditFindingComponent]
    });
    fixture = TestBed.createComponent(DetailAuditFindingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
