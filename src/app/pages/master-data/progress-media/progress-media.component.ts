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
import { MessageUtil } from 'src/app/core/utils/message.util';
import { ActionTypeEnum } from 'src/app/core/enums/action-type.enum';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { ProgressMediaService } from './services/progress-media.service';
import { ProgressMediaRequestBodyDTO } from './dtos/progress-media-request-body.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';

type ActionTypeKey = keyof typeof ActionTypeEnum;

@Component({
  selector: 'app-progress-media',
  templateUrl: './progress-media.component.html',
  styleUrls: ['./progress-media.component.css']
})
export class ProgressMediaComponent implements OnInit, OnDestroy {

  faPlus = faPlus;
  faPencil = faPencil;
  faFile = faFile;
  faTrash = faTrash;
  faXmark = faXmark;
  faAngleRight = faAngleRight;

  private readonly unsubscribe$: Subject<void> = new Subject();

  messageUtil: MessageUtil = new MessageUtil;
  progressMediaData: Array<DropdownDTO> = [];
  isProgressMediaActive: boolean = false;
  actionType: ActionTypeKey | undefined;
  uniqueId: string = '';
  progressMediaForm: FormGroup = <FormGroup>{};
  isLoading: boolean = false;

  constructor(
    private readonly progressMediaService: ProgressMediaService,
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
    this.getProgressMediaData();
  }

  createForm(): void {
    this.progressMediaForm = this.formBuilder.group({
      name: new FormControl<string>('', [Validators.required])
    });
  }

  getProgressMediaData(): void {
    this.isLoading = true;
    
    this.progressMediaService
      .getProgressMediaData()
      .pipe(
        tap({
          next: (val: ObjectResultDTO<DropdownDTO>) => {
            this.progressMediaData = val.data.item;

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

  showProgressMediaModal(action: ActionTypeKey, data?: DropdownDTO): void {
    this.progressMediaForm.reset();
    this.createForm();
    this.isProgressMediaActive = true;
    this.actionType = action;
    if (this.actionType === 'Edit') {
      this.progressMediaForm.patchValue({
        ...data
      });

      // For update data
      this.uniqueId = data?.uniqueId ? data?.uniqueId : '';
    }
  }

  closeProgressMediaModal(): void {
    this.isProgressMediaActive = false;
    this.actionType = undefined;
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteProgressMedia(id: string): void {
    this.isLoading = true;

    this.progressMediaService
      .destroyProgressMediaData(id)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Successfully deleted', 'success');

            this.getProgressMediaData();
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
    const object: ProgressMediaRequestBodyDTO = {
      ...this.progressMediaForm.value
    };

    if (this.actionType === 'Create') {
      this.progressMediaService
        .storeProgressMediaData(object)
        .pipe(
          tap({
            next: (_) => {
              this.messageUtil.swalMessage('Successfully created', 'success');

              this.getProgressMediaData();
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
      this.progressMediaService
        .updateProgressMediaData(this.uniqueId, object)
        .pipe(
          tap({
            next: (_) => {
              this.messageUtil.swalMessage('Successfully updated', 'success');

              this.getProgressMediaData();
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

    this.closeProgressMediaModal();
  }
}
