import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuditSummaryComponent } from './audit-summary.component';
import { AuditSummaryRoutingModule } from './audit-summary-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CreateAuditSummaryComponent } from './sub-pages/create-audit-summary/create-audit-summary.component';
import { AuditSummaryFormComponent } from './components/audit-summary-form/audit-summary-form.component';
import { EditAuditSummaryComponent } from './sub-pages/edit-audit-summary/edit-audit-summary.component';
import { DetailAuditSummaryComponent } from './sub-pages/detail-audit-summary/detail-audit-summary.component';

@NgModule({
  declarations: [
    AuditSummaryComponent,
    CreateAuditSummaryComponent,
    AuditSummaryFormComponent,
    EditAuditSummaryComponent,
    DetailAuditSummaryComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    FontAwesomeModule,
    AuditSummaryRoutingModule
  ]
})
export class AuditSummaryModule { }
