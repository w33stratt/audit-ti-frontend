import { NgModule } from '@angular/core';
import { faHouse } from '@fortawesome/free-solid-svg-icons';
import { ParentLabelsDTO } from 'src/app/core/dtos/parent-labels.dto';
import { RouterModule, Routes } from '@angular/router';
import { AuditTestingComponent } from './audit-testing.component';
import { EditAuditProgramComponent } from '../audit-program/sub-pages/edit-audit-program/edit-audit-program.component';
import { DetailAuditProgramComponent } from '../audit-program/sub-pages/detail-audit-program/detail-audit-program.component';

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
    component: AuditTestingComponent,
    data: {
      breadcrumb: {
        label: 'Audit Testing',
        parents: parents
      }
    }
  },
  { 
    path: 'edit/:uniqueId', 
    component: EditAuditProgramComponent, 
    data: {
      breadcrumb: {
        label: 'Edit Audit Testing',
        parents: [
          ...parents,
          {
            route: 'audit-testing',
            label: 'Audit Testing'
          }
        ]
      }
    }
  },
  { 
    path: 'detail/:uniqueId', 
    component: DetailAuditProgramComponent, 
    data: {
      breadcrumb: {
        label: 'Detail Audit Testing',
        parents: [
          ...parents,
          {
            route: 'audit-testing',
            label: 'Audit Testing'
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
export class AuditTestingRoutingModule { }
