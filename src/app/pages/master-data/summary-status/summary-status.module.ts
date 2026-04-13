import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SummaryStatusComponent } from './summary-status.component';
import { SummaryStatusRoutingModule } from './summary-status-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  declarations: [SummaryStatusComponent],
  imports: [
    CommonModule,
    SharedModule,
    FontAwesomeModule,
    SummaryStatusRoutingModule
  ]
})
export class SummaryStatusModule { }
