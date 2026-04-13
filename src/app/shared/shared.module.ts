import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LayoutComponent } from './components/layout/layout.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { RouterModule } from '@angular/router';
import { BreadcrumbComponent } from './components/breadcrumb/breadcrumb.component';
import { HeaderbarComponent } from './components/headerbar/headerbar.component';
import { CardAuditComponent } from './components/card/card-audit/card-audit.component';
import { CardChartComponent } from './components/card/card-chart/card-chart.component';
import { CardItemComponent } from './components/card/card-item/card-item.component';
import { FooterComponent } from './components/footer/footer.component';
import { InputTextComponent } from './components/input/input-text/input-text.component';
import { InputTextareaComponent } from './components/input/input-textarea/input-textarea.component';
import { InputSelectComponent } from './components/input/input-select/input-select.component';
import { InputNumberComponent } from './components/input/input-number/input-number.component';
import { InputDateComponent } from './components/input/input-date/input-date.component';
import { InputUploadFileComponent } from './components/input/input-upload-file/input-upload-file.component';
import { ModalComponent } from './components/modal/modal.component';
import { ModalBodyComponent } from './components/modal/components/modal-body/modal-body.component';
import { ModalFooterComponent } from './components/modal/components/modal-footer/modal-footer.component';
import { NgApexchartsModule } from 'ng-apexcharts';
import { PaginationComponent } from './components/pagination/pagination.component';
import { NotFoundComponent } from './components/pages/not-found/not-found.component';
import { InputSelectContentComponent } from './components/input/input-select/components/input-select-content/input-select-content.component';
import { LoadingComponent } from './components/loading/loading.component';
import { InputSearchComponent } from './components/input/input-search/input-search.component';
import { JoinArrayItemPipe } from './pipes/join-array-item.pipe';
import { InputMultipleSelectComponent } from './components/input/input-multiple-select/input-multiple-select.component';
import { InputColorComponent } from './components/input/input-color/input-color.component';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { SearchComponent } from './components/search/search.component';
import { PieChartComponent } from './components/chart/pie-chart/pie-chart.component';
import { BarChartComponent } from './components/chart/bar-chart/bar-chart.component';
import { ToggleMyProjectComponent } from './components/toggle-my-project/toggle-my-project.component';
import { InputSearchDropdownComponent } from './components/input/input-search-dropdown/input-search-dropdown.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgOptionHighlightModule } from '@ng-select/ng-option-highlight';
import { RemoveSpecialCharacterPipe } from './pipes/remove-special-character.pipe';
import { CardNotificationComponent } from './components/headerbar/components/card-notification/card-notification.component';
import { TooltipComponent } from './components/tooltip/tooltip.component';
import { EditorCustomComponent } from './components/editor-custom/editor-custom.component';

@NgModule({
  declarations: [
    LayoutComponent,
    SidebarComponent,
    BreadcrumbComponent,
    HeaderbarComponent,
    CardAuditComponent,
    CardChartComponent,
    CardItemComponent,
    FooterComponent,
    InputTextComponent,
    InputTextareaComponent,
    InputSelectComponent,
    InputSelectContentComponent,
    InputNumberComponent,
    InputDateComponent,
    InputUploadFileComponent,
    ModalComponent,
    ModalBodyComponent,
    ModalFooterComponent,
    PaginationComponent,
    NotFoundComponent,
    LoadingComponent,
    InputSearchComponent,
    JoinArrayItemPipe,
    InputMultipleSelectComponent,
    InputColorComponent,
    SearchComponent,
    PieChartComponent,
    BarChartComponent,
    ToggleMyProjectComponent,
    InputSearchDropdownComponent,
    RemoveSpecialCharacterPipe,
    CardNotificationComponent,
    TooltipComponent,
    EditorCustomComponent
  ],
  imports: [
    CommonModule,
    FontAwesomeModule, 
    RouterModule,
    NgMultiSelectDropDownModule.forRoot(),
    FormsModule,
    ReactiveFormsModule,
    NgApexchartsModule,
    NgSelectModule,
    NgOptionHighlightModule,
  ],
  exports: [
    LayoutComponent,
    SidebarComponent,
    BreadcrumbComponent,
    HeaderbarComponent,
    CardAuditComponent,
    CardChartComponent,
    CardItemComponent,
    FooterComponent,
    InputTextComponent,
    InputTextareaComponent,
    InputSelectComponent,
    InputSelectContentComponent,
    InputNumberComponent,
    InputDateComponent,
    InputUploadFileComponent,
    ModalComponent,
    ModalBodyComponent,
    ModalFooterComponent,
    PaginationComponent,
    LoadingComponent,
    InputSearchComponent,
    JoinArrayItemPipe,
    InputMultipleSelectComponent,
    InputColorComponent,
    SearchComponent,
    PieChartComponent,
    BarChartComponent,
    ToggleMyProjectComponent,
    InputSearchDropdownComponent,
    RemoveSpecialCharacterPipe,
    CardNotificationComponent,
    TooltipComponent,
    EditorCustomComponent
  ],
})
export class SharedModule { }
