import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuditTestingComponent } from './audit-testing.component';
import { AuditTestingRoutingModule } from './audit-testing-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  declarations: [AuditTestingComponent],
  imports: [
    CommonModule,
    SharedModule,
    FontAwesomeModule,
    AuditTestingRoutingModule
  ]
})
export class AuditTestingModule { }
