import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProgressMediaComponent } from './progress-media.component';
import { ProgressMediaRoutingModule } from './progress-media-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  declarations: [ProgressMediaComponent],
  imports: [
    CommonModule,
    SharedModule,
    FontAwesomeModule,
    ProgressMediaRoutingModule
  ]
})
export class ProgressMediaModule { }
