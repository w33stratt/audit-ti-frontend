import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuidanceComponent } from './guidance.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { GuidanceRoutingModule } from './guidance-routing.module';

@NgModule({
  declarations: [GuidanceComponent],
  imports: [
    CommonModule,
    SharedModule,
    GuidanceRoutingModule
  ]
})
export class GuidanceModule { }
