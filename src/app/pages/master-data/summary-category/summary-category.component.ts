import { Component, OnDestroy, OnInit } from '@angular/core';
import { 
  faPlus,
  faPencil, 
  faFile,
  faTrash,
  faXmark,
  faAngleRight
} from '@fortawesome/free-solid-svg-icons';
import { Subject, takeUntil, tap } from 'rxjs';
import { DropdownDTO } from 'src/app/core/dtos/dropdown.dto';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { SummaryCategoryService } from './services/summary-category.service';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { ActionTypeEnum } from 'src/app/core/enums/action-type.enum';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { SummaryCategoryRequestBodyDTO } from './dtos/summary-category-request-body.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';

type ActionTypeKey = keyof typeof ActionTypeEnum;

@Component({
  selector: 'app-summary-category',
  templateUrl: './summary-category.component.html',
  styleUrls: ['./summary-category.component.css']
})
export class SummaryCategoryComponent implements OnInit, OnDestroy {

  faPlus = faPlus;
  faPencil = faPencil;
  faFile = faFile;
  faTrash = faTrash;
  faXmark = faXmark;
  faAngleRight = faAngleRight;

  private readonly unsubscribe$: Subject<void> = new Subject();

  messageUtil: MessageUtil = new MessageUtil;
  summaryCategoryData: Array<DropdownDTO> = [];
  isSummaryCategoryActive: boolean = false;
  actionType: ActionTypeKey | undefined;
  uniqueId: string = '';
  summaryCategoryForm: FormGroup = <FormGroup>{};
  isLoading: boolean = false;

  constructor(
    private readonly summaryCategoryService: SummaryCategoryService,
    private readonly formBuilder: FormBuilder,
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
    this.getSummaryCategoryData();
  }

  createForm(): void {
    this.summaryCategoryForm = this.formBuilder.group({
      name: new FormControl<string>('', [Validators.required]),
      color: new FormControl<string>('#000000', [Validators.required]),
    });
  }

  getSummaryCategoryData(): void {
    this.isLoading = true;
    
    this.summaryCategoryService
      .getSummaryCategoryData()
      .pipe(
        tap({
          next: (val: ObjectResultDTO<DropdownDTO>) => {
            this.summaryCategoryData = val.data.item;

            this.isLoading = false;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;
            
            if (errorResponse.statusCode !== 404) {
              this.messageUtil.swalMessage(errorResponse.message, 'error');
            }

            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  showCategoryModal(action: ActionTypeKey, data?: DropdownDTO): void {
    this.summaryCategoryForm.reset();
    this.createForm();
    this.isSummaryCategoryActive = true;
    this.actionType = action;
    if (this.actionType === 'Edit') {
      this.summaryCategoryForm.patchValue({
        ...data
      });

      // For update data
      this.uniqueId = data?.uniqueId ? data?.uniqueId : '';
    }
  }

  closeCategoryModal(): void {
    this.isSummaryCategoryActive = false;
    this.actionType = undefined;
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteSummaryCategory(id: string): void {
    this.isLoading = true;

    this.summaryCategoryService
      .destroySummaryCategoryData(id)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Successfully deleted', 'success');

            this.getSummaryCategoryData();
          },
          error: (_) => {
            this.messageUtil.swalMessage('Delete failed', 'error');

            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  onSubmitData(): void {
    this.isLoading = true;
    const object: SummaryCategoryRequestBodyDTO = {
      ...this.summaryCategoryForm.value
    };

    if (this.actionType === 'Create') {
      this.summaryCategoryService
        .storeSummaryCategoryData(object)
        .pipe(
          tap({
            next: (_) => {
              this.messageUtil.swalMessage('Successfully created', 'success');

              this.getSummaryCategoryData();
              this.actionType = undefined;
            },
            error: (_) => {
              this.messageUtil.swalMessage('Create failed', 'error');

              this.actionType = undefined;
              this.isLoading = false;
            }
          }),
          takeUntil(this.unsubscribe$)
        )
        .subscribe();
    } else if (this.actionType === 'Edit') {
      this.summaryCategoryService
        .updateSummaryCategoryData(this.uniqueId, object)
        .pipe(
          tap({
            next: (_) => {
              this.messageUtil.swalMessage('Successfully updated', 'success');

              this.getSummaryCategoryData();
              this.actionType = undefined;
            },
            error: (_) => {
              this.messageUtil.swalMessage('Update failed', 'error');

              this.actionType = undefined;
              this.isLoading = false;
            }
          }),
          takeUntil(this.unsubscribe$)
        )
        .subscribe();
    }

    this.closeCategoryModal();
  }
}
