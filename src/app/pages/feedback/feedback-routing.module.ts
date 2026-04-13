import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { faHouse } from '@fortawesome/free-solid-svg-icons';
import { ParentLabelsDTO } from 'src/app/core/dtos/parent-labels.dto';
import { FeedbackComponent } from './feedback.component';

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
    component: FeedbackComponent,
    data: {
      breadcrumb: {
        label: 'Feedback Application',
        parents: parents
      }
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FeedbackRoutingModule { }
