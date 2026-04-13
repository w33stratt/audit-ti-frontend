import { Component, OnDestroy, OnInit } from '@angular/core';
import { 
  faPlus,
  faXmark,
  faAngleRight,
  faCircleInfo
} from '@fortawesome/free-solid-svg-icons';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { FeedbackRequestBodyDTO } from './dtos/feedback-request-body.dto';
import { FeedbackService } from './services/feedback.service';
import { Subject, takeUntil, tap } from 'rxjs';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { FeedbackDTO } from './dtos/feedback.dto';
import { FeedbackResultDTO } from './dtos/feedback-result.dto';
import { MetaDTO } from 'src/app/core/dtos/pagination.dto';
import { FeedbackPaginationDTO } from './dtos/feedback-pagination.dto';
import { UserSoeService } from 'src/app/core/services/user.soe.service';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class FeedbackComponent implements OnInit, OnDestroy {

  faPlus = faPlus;
  faXmark = faXmark;
  faAngleRight = faAngleRight;
  faCircleInfo = faCircleInfo;

  private readonly unsubscribe$: Subject<void> = new Subject();

  isFeedbackModalActive: boolean = false;
  feedbackForm: FormGroup = <FormGroup>{};
  messageUtil: MessageUtil = new MessageUtil;
  isLoading: boolean = false;
  isLoadingEmployeeInfo: boolean = false;
  indexEmployeeInfo: number | null = null;
  userInfo: SoeDTO = <SoeDTO>{};
  employeeInfo: SoeDTO = <SoeDTO>{};
  feedbackData: Array<FeedbackDTO> = [];
  stars: Array<number> = [1, 2, 3, 4, 5];
  meta: MetaDTO = {
    currentPage: 0,
    totalPage: 0,
    totalItems: 0,
    totalItemsPerPage: 0
  };
  role: string = '';

  constructor(
    private readonly feedbackService: FeedbackService,
    private readonly formBuilder: FormBuilder,
    private readonly localStorageService: LocalStorageService,
    private readonly userSoeService: UserSoeService,
  ) { }

  ngOnInit(): void {
    this.createForm();
    this.initData();
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  initData(): void {
    this.getUserDataFromLocalStorage();
    this.getRoleFromLocalStorage();
    const params = {
      "page": 1,
      'show': 10,
    };
    this.getFeedbackData(params);
  }

  createForm(): void {
    this.feedbackForm = this.formBuilder.group({
      rating: new FormControl<number | null>(null, [Validators.required]),
      review: new FormControl<string>('', [Validators.required]),
    });
  }

  getRoleFromLocalStorage(): void {
    const roleResult: any = { ...this.localStorageService.getData(LocalServiceConst.ROLE) };
    this.role = roleResult.result.toUpperCase();
  }

  getUserDataFromLocalStorage(): void {
    const userInfo: any = { ...this.localStorageService.getData(LocalServiceConst.USER_INFO) };
    this.userInfo = JSON.parse(userInfo.result);
  }

  getFeedbackData(params: FeedbackPaginationDTO) {
    this.isLoading = true;
    const object = this.role === 'ADMINISTRATOR' ? {
      ...params,
      pagination: true
    } : {
      ...params,
      pagination: true,
      search_personal_number: this.userInfo.personalNumber
    };
    this.feedbackService
      .getFeedbackData({ ...object })
      .pipe(
        tap({
          next: (val: FeedbackResultDTO<FeedbackDTO>) => {
            this.feedbackData = val.data;

            this.meta = {
              currentPage: val.meta.page as number,
              totalPage: val.totalPage,
              totalItems: val.totalAll,
              totalItemsPerPage: val.meta.show as number,
            }
            this.isLoading = false;
          },
          error: (_) => {
            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to send this feedback?',
    icon: 'question',
  })
  submitFeedback() {
    this.isLoading = true;
    this.isFeedbackModalActive = false;
    
    const object: FeedbackRequestBodyDTO = {
      app: "audit-ti",
      personal_number: this.userInfo.personalNumber,
      review_text: this.feedbackForm.value.review,
      scope: ['project'],
      rating: this.feedbackForm.value.rating
    };
    this.feedbackService
      .storeData(object)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Successfully created', 'success');

            const params = {
              "page": 1,
              'show': 10,
            };
            this.getFeedbackData(params);
          },
          error: (_) => {
            this.isLoading = false;
            this.messageUtil.swalMessage('Create failed', 'error');
          },
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  showFeedbackModal(): void {
    this.isFeedbackModalActive = true;
  }

  closeFeedbackModal(): void {
    this.isFeedbackModalActive = false;
    this.feedbackForm.reset();
  }

  setRating(rating: number): void {
    this.feedbackForm.patchValue({
      rating: rating,
    })
  }

  async getEmployeeInfo(personalNumber: string, idx: number): Promise<void> {
    this.isLoadingEmployeeInfo = true;
    this.indexEmployeeInfo = idx;
    this.employeeInfo = await this.userSoeService.getEmployeeInfo(personalNumber);
    this.isLoadingEmployeeInfo = false;
  }

  onResetEmployeeInfo(): void {
    this.indexEmployeeInfo = null;
    this.employeeInfo = <SoeDTO>{};
  }
}
