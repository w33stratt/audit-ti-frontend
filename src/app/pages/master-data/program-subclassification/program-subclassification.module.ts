import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProgramSubclassificationComponent } from './program-subclassification.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ProgramSubclassificationRoutingModule } from './program-subclassification-routing.module';

@NgModule({
  declarations: [ProgramSubclassificationComponent],
  imports: [
    CommonModule,
    SharedModule,
    FontAwesomeModule,
    ProgramSubclassificationRoutingModule
  ]
})
export class ProgramSubclassificationModule { }
