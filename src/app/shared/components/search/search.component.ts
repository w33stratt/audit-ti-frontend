import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { faXmark, faFilter, faArrowsRotate } from '@fortawesome/free-solid-svg-icons';
import { PaginationParamsDTO } from 'src/app/core/dtos/pagination-params.dto';
import { LocalServiceConst } from '../../const/local-service.const';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {

  @Input() filterList: Array<{ key: string; value: string }> = [];
  @Input() isShowYear: boolean = true;
  @Input() paginationForm: FormGroup = <FormGroup>{};

  @Output() getDataEvent: EventEmitter<PaginationParamsDTO> = new EventEmitter();

  faXmark = faXmark;
  faFilter = faFilter;
  faArrowsRotate = faArrowsRotate;

  readonly currentYear: Date = new Date();

  years: Array<number> = [];
  searchQuery: FormControl = new FormControl<string>('');
  selectedYear: FormControl = new FormControl<number | null>(null);
  filterBy: FormControl = new FormControl<string>('');
  userInfo: SoeDTO = <SoeDTO>{};
  isFilterShow: boolean = false;

  constructor(
    private readonly localStorageService: LocalStorageService,
  ) { }

  ngOnInit(): void {
    this.getUserDataFromLocalStorage();

    const startYear = 2017; // Change this if you want a different start year
    for (let year = startYear; year <= this.currentYear.getFullYear(); year++) {
      this.years.push(year);
    }
    this.years.sort((a, b) => b - a);
    
    this.selectedYear.valueChanges.subscribe((val) => {
      if (val) {
        if (this.paginationForm.value.role === 'AUDITEE') {
          this.getDataEvent.emit({
            ...this.paginationForm.value,
            page: 1,
            take: 10,
            project: this.userInfo.personalNumber,
            year: val
          });
        } else {
          this.getDataEvent.emit({
            ...this.paginationForm.value,
            page: 1,
            take: 10,
            year: val
          });
        }
      }
    });
    this.filterBy.valueChanges.subscribe((val) => {
      if (val) {
        this.searchQuery.reset();
      }
    });
  }

  getUserDataFromLocalStorage(): void {
    const userInfo: any = { ...this.localStorageService.getData(LocalServiceConst.USER_INFO) };
    this.userInfo = JSON.parse(userInfo.result);
  }

  onSearch(): void {
    if (this.searchQuery.value) {
      if (this.selectedYear.value) {
        if (this.paginationForm.value.role === 'AUDITEE') {
          this.getDataEvent.emit({
            ...this.paginationForm.value,
            page: 1,
            take: 10,
            project: this.userInfo.personalNumber,
            year: this.selectedYear.value,
            filterBy: this.filterBy.value,
            keyword: this.searchQuery.value
          });
        } else {
          this.getDataEvent.emit({
            ...this.paginationForm.value,
            page: 1,
            take: 10,
            year: this.selectedYear.value,
            filterBy: this.filterBy.value,
            keyword: this.searchQuery.value
          });
        }
      } else {
        if (this.paginationForm.value.role === 'AUDITEE') {
          this.getDataEvent.emit({
            ...this.paginationForm.value,
            page: 1,
            take: 10,
            project: this.userInfo.personalNumber,
            filterBy: this.filterBy.value,
            keyword: this.searchQuery.value
          });
        } else {
          this.getDataEvent.emit({
            ...this.paginationForm.value,
            page: 1,
            take: 10,
            filterBy: this.filterBy.value,
            keyword: this.searchQuery.value
          });
        }
      }
    }
  }

  resetFilter(): void {
    this.closeFilterModal();
    
    this.filterBy.reset();
    this.searchQuery.reset();
    this.selectedYear.reset()

    if (this.paginationForm.value.role === 'AUDITEE') {
      this.getDataEvent.emit({
        ...this.paginationForm.value,
        page: 1,
        take: 10,
        project: this.userInfo.personalNumber
      });
    } else {
      this.getDataEvent.emit({
        ...this.paginationForm.value,
        page: 1,
        take: 10
      });
    }
  }

  showFilterModal(): void {
    this.isFilterShow = true;
  }

  closeFilterModal(): void {
    this.isFilterShow = false;
  }
}
