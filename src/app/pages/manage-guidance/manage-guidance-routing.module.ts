import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ManageGuidanceComponent } from './manage-guidance.component';
import { DetailGuidanceComponent } from './sub-pages/detail-guidance/detail-guidance.component';
import { CreateGuidanceComponent } from './sub-pages/create-guidance/create-guidance.component';
import { ParentLabelsDTO } from 'src/app/core/dtos/parent-labels.dto';
import { faHouse } from '@fortawesome/free-solid-svg-icons';
import { EditGuidanceComponent } from './sub-pages/edit-guidance/edit-guidance.component';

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
    component: ManageGuidanceComponent,
    data: {
      breadcrumb: {
        label: 'Manage Guidance',
        parents: parents
      }
    }
  },
  { 
    path: 'create', 
    component: CreateGuidanceComponent,
    data: {
      breadcrumb: {
        label: 'Create Guidance',
        parents: [
          ...parents,
          {
            route: 'manage-guidance',
            label: 'Manage Guidance'
          }
        ]
      }
    }
  },
  { 
    path: 'detail/:uniqueId', 
    component: DetailGuidanceComponent,
    data: {
      breadcrumb: {
        label: 'Detail Guidance',
        parents: [
          ...parents,
          {
            route: 'manage-guidance',
            label: 'Manage Guidance'
          }
        ]
      }
    }
  },
  { 
    path: 'edit/:uniqueId', 
    component: EditGuidanceComponent,
    data: {
      breadcrumb: {
        label: 'Edit Guidance',
        parents: [
          ...parents,
          {
            route: 'manage-guidance',
            label: 'Manage Guidance'
          }
        ]
      }
    }
  },
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ManageGuidanceRoutingModule { }
