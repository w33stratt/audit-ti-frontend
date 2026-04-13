import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { faHouse } from '@fortawesome/free-solid-svg-icons';
import { ParentLabelsDTO } from 'src/app/core/dtos/parent-labels.dto';
import { AuditSummaryComponent } from './audit-summary.component';
import { CreateAuditSummaryComponent } from './sub-pages/create-audit-summary/create-audit-summary.component';
import { DetailAuditSummaryComponent } from './sub-pages/detail-audit-summary/detail-audit-summary.component';
import { EditAuditSummaryComponent } from './sub-pages/edit-audit-summary/edit-audit-summary.component';

const parents: Array<ParentLabelsDTO> = [
  {
    route: '/dashboard',
    label: 'Home',
    icon: faHouse
  }
];

const routes: Routes = [
  { 
    path: '', 
    component: AuditSummaryComponent,
    data: {
      breadcrumb: {
        label: 'Audit Summary',
        parents: parents
      }
    }
  },
  { 
    path: 'create', 
    component: CreateAuditSummaryComponent, 
    data: {
      breadcrumb: {
        label: 'Create Audit Summary',
        parents: [
          ...parents,
          {
            route: 'audit-summary',
            label: 'Audit Summary'
          }
        ]
      }
    }
  },
  { 
    path: 'edit/:uniqueId', 
    component: EditAuditSummaryComponent, 
    data: {
      breadcrumb: {
        label: 'Edit Audit Summary',
        parents: [
          ...parents,
          {
            route: 'audit-summary',
            label: 'Audit Summary'
          }
        ]
      }
    }
  },
  { 
    path: 'detail/:uniqueId', 
    component: DetailAuditSummaryComponent, 
    data: {
      breadcrumb: {
        label: 'Detail Audit Summary',
        parents: [
          ...parents,
          {
            route: 'audit-summary',
            label: 'Audit Summary'
          }
        ]
      }
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuditSummaryRoutingModule { }
