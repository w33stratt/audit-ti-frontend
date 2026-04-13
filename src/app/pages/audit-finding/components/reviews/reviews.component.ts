import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { 
  faPencil,
  faTrash
} from '@fortawesome/free-solid-svg-icons';
import { ActionTypeEnum } from 'src/app/core/enums/action-type.enum';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { Subject, takeUntil, tap } from 'rxjs';
import { ReviewsDTO } from '../../dtos/reviews.dto';
import { ReviewsInsertBodyDTO } from '../../dtos/reviews-insert-body.dto';
import { ReviewsService } from '../../services/reviews.service';

type ActionTypeKey = keyof typeof ActionTypeEnum;

@Component({
  selector: 'app-reviews',
  templateUrl: './reviews.component.html',
  styleUrls: ['./reviews.component.css']
})
export class ReviewsComponent implements OnInit, OnChanges {

  @Input() isEnable: boolean = true;
  @Input() temporaryFindingId!: number;
  @Input() reviewsData: Array<ReviewsDTO> = [];

  @Output() getDataEvent: EventEmitter<string> = new EventEmitter();

  faTrash = faTrash;
  faPencil = faPencil;

  private readonly unsubscribe$: Subject<void> = new Subject();
  private readonly localStorageService: LocalStorageService;

  userInfo: SoeDTO = <SoeDTO>{};
  messageUtil: MessageUtil = new MessageUtil;
  reviewForm: FormControl = new FormControl<string>('', [Validators.required]);
  reviewList: Array<ReviewsDTO> = [];
  actionType: ActionTypeKey | undefined;
  selectedReviews: ReviewsDTO = <ReviewsDTO>{};
  isLoading: boolean = false;
  role: string = '';

  constructor(
    private readonly reviewsService: ReviewsService,
  ) {
    this.localStorageService = new LocalStorageService()
  }

  ngOnInit(): void {
    this.initData();
  }

  initData(): void {
    this.getUserInfoFromLocalStorage();
    this.getRoleFromLocalStorage();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['reviewsData'] &&
      changes['reviewsData']?.previousValue !== changes['reviewsData']?.currentValue
    ) {
      this.reviewList = this.reviewsData;
    }
  }

  getRoleFromLocalStorage(): void {
    const roleResult: any = { ...this.localStorageService.getData(LocalServiceConst.ROLE) };
    this.role = roleResult.result.toUpperCase();
  }

  getUserInfoFromLocalStorage(): void {
    const userInfoResult: any = { ...this.localStorageService.getData(LocalServiceConst.USER_INFO) };
    this.userInfo = JSON.parse(userInfoResult?.result);
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  addReviews(): void {
    this.isLoading = true;

    const objectBody: ReviewsInsertBodyDTO = {
      temporaryFindingsId: this.temporaryFindingId,
      personalNum: this.userInfo.personalNumber,
      review: this.reviewForm.value
    };

    this.reviewsService
      .storeReviewsData(objectBody)
      .pipe(
        tap({
          next: (_) => {
            this.isLoading = false;

            this.messageUtil.swalMessage('Successfully created', 'success');
            this.reviewForm.reset();
            this.getDataEvent.emit();
          },
          error: (_) => {
            this.messageUtil.swalMessage('Create failed', 'error');

            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  editReviews(idx: number, item: ReviewsDTO): void {
    this.selectedReviews = item;
    this.actionType = 'Edit';
    this.reviewForm.patchValue(this.reviewList[idx].review);
  }

  cancelReviews(): void {
    this.actionType = undefined;
    this.reviewForm.reset();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to update this data?',
    icon: 'question',
  })
  updateReviews(): void {
    const objectBody: ReviewsInsertBodyDTO = {
      temporaryFindingsId: this.temporaryFindingId,
      personalNum: this.userInfo.personalNumber,
      review: this.reviewForm.value
    };

    this.reviewsService
      .updateReviewsData(this.selectedReviews.uniqueId, objectBody)
      .pipe(
        tap({
          next: (_) => {
            this.isLoading = false;

            this.messageUtil.swalMessage('Successfully updated', 'success');
            this.reviewForm.reset();
            this.actionType = undefined;
            this.getDataEvent.emit();
          },
          error: (_) => {
            this.messageUtil.swalMessage('Update failed', 'error');

            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteReviews(id: string): void {
    this.reviewsService
      .destroyReviewsData(id)
      .pipe(
        tap({
          next: (_) => {
            this.isLoading = false;

            this.messageUtil.swalMessage('Successfully deleted', 'success');
            this.getDataEvent.emit();
          },
          error: (_) => {
            this.messageUtil.swalMessage('Deleted failed', 'error');

            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }
}
