import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { faGears } from '@fortawesome/free-solid-svg-icons';
import { ParentLabelsDTO } from 'src/app/core/dtos/parent-labels.dto';
import { SummaryCategoryComponent } from './summary-category.component';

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
    component: SummaryCategoryComponent,
    data: {
      breadcrumb: {
        label: 'Summary Category',
        parents: parents
      }
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SummaryCategoryRoutingModule { }
