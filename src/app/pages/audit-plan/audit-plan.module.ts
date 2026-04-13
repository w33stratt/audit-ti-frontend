import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuditPlanComponent } from './audit-plan.component';
import { AuditPlanRoutingModule } from './audit-plan-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  declarations: [AuditPlanComponent],
  imports: [
    CommonModule,
    SharedModule,
    FontAwesomeModule,
    AuditPlanRoutingModule
  ],
})
export class AuditPlanModule { }
