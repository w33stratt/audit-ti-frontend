import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardAuditComponent } from './card-audit.component';

describe('CardAuditComponent', () => {
  let component: CardAuditComponent;
  let fixture: ComponentFixture<CardAuditComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CardAuditComponent]
    });
    fixture = TestBed.createComponent(CardAuditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
