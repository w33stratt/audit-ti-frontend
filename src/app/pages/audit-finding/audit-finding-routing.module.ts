import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { faHouse } from '@fortawesome/free-solid-svg-icons';
import { ParentLabelsDTO } from 'src/app/core/dtos/parent-labels.dto';
import { AuditFindingComponent } from './audit-finding.component';
import { CreateAuditFindingComponent } from './sub-pages/create-audit-finding/create-audit-finding.component';
import { DetailAuditFindingComponent } from './sub-pages/detail-audit-finding/detail-audit-finding.component';
import { EditAuditFindingComponent } from './sub-pages/edit-audit-finding/edit-audit-finding.component';
import { EditTemporaryFindingComponent } from './sub-pages/edit-temporary-finding/edit-temporary-finding.component';
import { DetailTemporaryFindingComponent } from './sub-pages/detail-temporary-finding/detail-temporary-finding.component';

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
    component: AuditFindingComponent,
    data: {
      breadcrumb: {
        label: 'Audit Finding',
        parents: parents
      }
    }
  },
  { 
    path: 'create', 
    component: CreateAuditFindingComponent, 
    data: {
      breadcrumb: {
        label: 'Create Audit Finding',
        parents: [
          ...parents,
          {
            route: 'audit-finding',
            label: 'Audit Finding'
          }
        ]
      }
    }
  },
  { 
    path: 'edit-finding/:uniqueId', 
    component: EditAuditFindingComponent, 
    data: {
      breadcrumb: {
        label: 'Edit Audit Finding',
        parents: [
          ...parents,
          {
            route: 'audit-finding',
            label: 'Audit Finding'
          }
        ]
      }
    }
  },
  { 
    path: 'detail-finding/:uniqueId', 
    component: DetailAuditFindingComponent, 
    data: {
      breadcrumb: {
        label: 'Detail Audit Finding',
        parents: [
          ...parents,
          {
            route: 'audit-finding',
            label: 'Audit Finding'
          }
        ]
      }
    }
  },
  { 
    path: 'edit-temporary/:uniqueId', 
    component: EditTemporaryFindingComponent, 
    data: {
      breadcrumb: {
        label: 'Edit Temporary Finding',
        parents: [
          ...parents,
          {
            route: 'audit-finding',
            label: 'Temporary Finding'
          }
        ]
      }
    }
  },
  { 
    path: 'detail-temporary/:uniqueId', 
    component: DetailTemporaryFindingComponent, 
    data: {
      breadcrumb: {
        label: 'Detail Temporary Finding',
        parents: [
          ...parents,
          {
            route: 'audit-finding',
            label: 'Temporary Finding'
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
export class AuditFindingRoutingModule { }
