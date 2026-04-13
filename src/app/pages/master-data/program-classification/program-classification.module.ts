import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProgramClassificationComponent } from './program-classification.component';
import { ProgramClassificationRoutingModule } from './program-classification-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  declarations: [ProgramClassificationComponent],
  imports: [
    CommonModule,
    SharedModule,
    FontAwesomeModule,
    ProgramClassificationRoutingModule
  ]
})
export class ProgramClassificationModule { }
