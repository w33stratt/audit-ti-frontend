import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeedbackComponent } from './feedback.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { FeedbackRoutingModule } from './feedback-routing.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  declarations: [FeedbackComponent],
  imports: [
    CommonModule,
    SharedModule,
    FontAwesomeModule,
    FeedbackRoutingModule
  ]
})
export class FeedbackModule { }
