import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { faHouse } from '@fortawesome/free-solid-svg-icons';
import { ParentLabelsDTO } from 'src/app/core/dtos/parent-labels.dto';
import { AuditProgramComponent } from './audit-program.component';
import { DetailAuditProgramComponent } from './sub-pages/detail-audit-program/detail-audit-program.component';
import { EditAuditProgramComponent } from './sub-pages/edit-audit-program/edit-audit-program.component';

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
    component: AuditProgramComponent,
    data: {
      breadcrumb: {
        label: 'Audit Program',
        parents: parents
      }
    }
  },
  { 
    path: 'edit/:uniqueId', 
    component: EditAuditProgramComponent, 
    data: {
      breadcrumb: {
        label: 'Edit Audit Program',
        parents: [
          ...parents,
          {
            route: 'audit-program',
            label: 'Audit Program'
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
        label: 'Detail Audit Program',
        parents: [
          ...parents,
          {
            route: 'audit-program',
            label: 'Audit Program'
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
export class AuditProgramRoutingModule { }
