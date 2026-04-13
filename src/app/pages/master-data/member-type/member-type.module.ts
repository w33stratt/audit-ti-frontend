import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MemberTypeRoutingModule } from './member-type-routing.module';
import { MemberTypeComponent } from './member-type.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  declarations: [MemberTypeComponent],
  imports: [
    CommonModule,
    SharedModule,
    FontAwesomeModule,
    MemberTypeRoutingModule
  ]
})
export class MemberTypeModule { }
