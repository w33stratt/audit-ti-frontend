import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuditFindingRoutingModule } from './audit-finding-routing.module';
import { AuditFindingComponent } from './audit-finding.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { AuditProgressTabComponent } from './components/tabs/audit-progress-tab/audit-progress-tab.component';
import { AuditFindingTabComponent } from './components/tabs/audit-finding-tab/audit-finding-tab.component';
import { CreateAuditFindingComponent } from './sub-pages/create-audit-finding/create-audit-finding.component';
import { EditAuditFindingComponent } from './sub-pages/edit-audit-finding/edit-audit-finding.component';
import { AuditFindingFormComponent } from './components/form/audit-finding-form/audit-finding-form.component';
import { DetailAuditFindingComponent } from './sub-pages/detail-audit-finding/detail-audit-finding.component';
import { TemporaryFindingTabComponent } from './components/tabs/temporary-finding-tab/temporary-finding-tab.component';
import { TemporaryFindingFormComponent } from './components/form/temporary-finding-form/temporary-finding-form.component';
import { DetailTemporaryFindingComponent } from './sub-pages/detail-temporary-finding/detail-temporary-finding.component';
import { EditTemporaryFindingComponent } from './sub-pages/edit-temporary-finding/edit-temporary-finding.component';
import { ReviewsComponent } from './components/reviews/reviews.component';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AuditFindingComponent,
    AuditProgressTabComponent,
    AuditFindingTabComponent,
    TemporaryFindingTabComponent,
    CreateAuditFindingComponent,
    AuditFindingFormComponent,
    TemporaryFindingFormComponent,
    EditAuditFindingComponent,
    EditTemporaryFindingComponent,
    DetailAuditFindingComponent,
    DetailTemporaryFindingComponent,
    ReviewsComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    FontAwesomeModule,
    ReactiveFormsModule,
    AuditFindingRoutingModule
  ]
})
export class AuditFindingModule { }
