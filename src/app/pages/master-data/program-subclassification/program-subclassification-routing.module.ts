import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { faGears } from '@fortawesome/free-solid-svg-icons';
import { ParentLabelsDTO } from 'src/app/core/dtos/parent-labels.dto';
import { ProgramSubclassificationComponent } from './program-subclassification.component';

const parents: Array<ParentLabelsDTO> = [
  {
    route: '/dashboard',
    label: 'Master',
    icon: faGears
  }
];

const routes: Routes = [
  { 
    path: '', 
    component: ProgramSubclassificationComponent,
    data: {
      breadcrumb: {
        label: 'Program Sub Classification',
        parents: parents
      }
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProgramSubclassificationRoutingModule { }
