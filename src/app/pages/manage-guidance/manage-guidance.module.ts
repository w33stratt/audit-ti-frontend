import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CreateGuidanceComponent } from './sub-pages/create-guidance/create-guidance.component';
import { DetailGuidanceComponent } from './sub-pages/detail-guidance/detail-guidance.component';
import { ManageGuidanceComponent } from './manage-guidance.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ManageGuidanceRoutingModule } from './manage-guidance-routing.module';
import { EditGuidanceComponent } from './sub-pages/edit-guidance/edit-guidance.component';
import { GuidanceFormComponent } from './components/guidance-form/guidance-form.component';

@NgModule({
  declarations: [
    ManageGuidanceComponent,
    DetailGuidanceComponent,
    CreateGuidanceComponent,
    EditGuidanceComponent,
    GuidanceFormComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    FontAwesomeModule,
    ManageGuidanceRoutingModule
  ]
})
export class ManageGuidanceModule { }
