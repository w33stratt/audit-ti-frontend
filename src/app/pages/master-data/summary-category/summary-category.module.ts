import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SummaryCategoryComponent } from './summary-category.component';
import { SummaryCategoryRoutingModule } from './summary-category-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  declarations: [SummaryCategoryComponent],
  imports: [
    CommonModule,
    SharedModule,
    FontAwesomeModule,
    SummaryCategoryRoutingModule
  ]
})
export class SummaryCategoryModule { }
