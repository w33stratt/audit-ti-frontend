import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuditProgramComponent } from './audit-program.component';
import { AuditProgramRoutingModule } from './audit-program-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { EditAuditProgramComponent } from './sub-pages/edit-audit-program/edit-audit-program.component';
import { NotesComponent } from './components/notes/notes.component';
import { AuditProgramFormComponent } from './components/audit-program-form/audit-program-form.component';
import { DetailAuditProgramComponent } from './sub-pages/detail-audit-program/detail-audit-program.component';
import { AllTabComponent } from './components/tabs/all-tab/all-tab.component';
import { NeedApprovalTabComponent } from './components/tabs/need-approval-tab/need-approval-tab.component';
import { NeedReviewTabComponent } from './components/tabs/need-review-tab/need-review-tab.component';
import { ProgramApprovalStatusPipe } from './pipes/program-approval-status.pipe';

@NgModule({
  declarations: [
    AuditProgramComponent, 
    EditAuditProgramComponent, 
    NotesComponent, 
    AuditProgramFormComponent, 
    DetailAuditProgramComponent, 
    AllTabComponent, 
    NeedApprovalTabComponent, 
    NeedReviewTabComponent,
    ProgramApprovalStatusPipe
  ],
  imports: [
    CommonModule,
    SharedModule,
    FontAwesomeModule,
    AuditProgramRoutingModule
  ]
})
export class AuditProgramModule { }
