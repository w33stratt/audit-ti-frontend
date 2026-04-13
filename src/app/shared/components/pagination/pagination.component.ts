import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { 
  faChevronDown,
  faChevronLeft,
  faChevronRight,
} from '@fortawesome/free-solid-svg-icons';
import { PaginationParamsDTO } from 'src/app/core/dtos/pagination-params.dto';
import { MetaDTO } from 'src/app/core/dtos/pagination.dto';
import { FeedbackPaginationDTO } from 'src/app/pages/feedback/dtos/feedback-pagination.dto';

@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.css']
})
export class PaginationComponent {

  @Input() isReview: boolean = false;
  @Input() meta: MetaDTO = <MetaDTO>{};
  @Input() filterObject: { [key: string]: string | number } = {};

  @Output() getDataEvent: EventEmitter<PaginationParamsDTO> = new EventEmitter();
  @Output() getFeedbackDataEvent: EventEmitter<FeedbackPaginationDTO> = new EventEmitter();

  faChevronDown = faChevronDown;
  faChevronLeft = faChevronLeft;
  faChevronRight = faChevronRight;

  isSelectRowActive: boolean = false;
  rowsPerPage: number = 10;

  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['meta'] &&
      changes['meta']?.previousValue !== changes['meta']?.currentValue
    ) {
      const metaObject: MetaDTO = changes['meta'].currentValue;
      this.rowsPerPage = metaObject.totalItemsPerPage;
    }
  }

  toggleSelectRow(): void {
    this.isSelectRowActive = !this.isSelectRowActive;
  }

  handleLimit(pageLimit: number): void {
    if (this.isReview) {
      const params: FeedbackPaginationDTO = {
        page: 1,
        show: pageLimit
      };
      this.getFeedbackDataEvent.emit(params);
    } else {
      const params: PaginationParamsDTO = {
        ...this.filterObject,
        sorting:'createdAt',
        orderBy: 'asc',
        page: 1,
        take: pageLimit
      };
      this.getDataEvent.emit(params);
    }
    this.isSelectRowActive = false;
  }

  onChangePage(page: any): void {
    const currentPage = Math.floor(parseInt(page.target.value));
    if (currentPage >= 1 && currentPage <= this.meta.totalPage) {
      if (this.isReview) {
        const params: FeedbackPaginationDTO = {
          page: currentPage,
          show: this.rowsPerPage
        };
        this.getFeedbackDataEvent.emit(params);
      } else {
        const params: PaginationParamsDTO = {
          ...this.filterObject,
          sorting:'createdAt',
          orderBy: 'asc',
          page: currentPage,
          take: this.rowsPerPage
        };
        this.getDataEvent.emit(params);
      }
    }
  }

  previousPage(): void {
    if (this.meta.currentPage - 1 >= 1) {
      if (this.isReview) {
        const params: FeedbackPaginationDTO = {
          page: this.meta.currentPage - 1,
          show: this.rowsPerPage
        };
        this.getFeedbackDataEvent.emit(params);
      } else {
        const params: PaginationParamsDTO = {
          ...this.filterObject,
          sorting:'createdAt',
          orderBy: 'asc',
          page: this.meta.currentPage - 1,
          take: this.rowsPerPage
        };
        this.getDataEvent.emit(params);
      }
    }
  }

  nextPage(): void {
    if (this.meta.currentPage + 1 <= this.meta.totalPage) {
      if (this.isReview) {
        const params: FeedbackPaginationDTO = {
          page: this.meta.currentPage + 1,
          show: this.rowsPerPage
        };
        this.getFeedbackDataEvent.emit(params);
      } else {
        const params: PaginationParamsDTO = {
          ...this.filterObject,
          sorting:'createdAt',
          orderBy: 'asc',
          page: this.meta.currentPage + 1,
          take: this.rowsPerPage
        };
        this.getDataEvent.emit(params);
      }
    }
  }

  onSelectPage(page: number): void {
    if (this.isReview) {
      const params: FeedbackPaginationDTO = {
        page: page,
        show: this.rowsPerPage
      };
      this.getFeedbackDataEvent.emit(params);
    } else {
      const params: PaginationParamsDTO = {
        ...this.filterObject,
        sorting:'createdAt',
        orderBy: 'asc',
        page: page,
        take: this.rowsPerPage
      };
      this.getDataEvent.emit(params);
    }
  }
}
