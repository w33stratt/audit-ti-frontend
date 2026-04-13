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
import { ProgramClassificationService } from './services/program-classification.service';
import { ProgramClassificationRequestBodyDTO } from './dtos/program-classification-request-body.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';

type ActionTypeKey = keyof typeof ActionTypeEnum;

@Component({
  selector: 'app-program-classification',
  templateUrl: './program-classification.component.html',
  styleUrls: ['./program-classification.component.css']
})
export class ProgramClassificationComponent implements OnInit, OnDestroy {

  faPlus = faPlus;
  faPencil = faPencil;
  faFile = faFile;
  faTrash = faTrash;
  faXmark = faXmark;
  faAngleRight = faAngleRight;

  private readonly unsubscribe$: Subject<void> = new Subject();

  messageUtil: MessageUtil = new MessageUtil;
  classificationData: Array<DropdownDTO> = [];
  isClassificationActive: boolean = false;
  actionType: ActionTypeKey | undefined;
  uniqueId: string = '';
  classificationForm: FormGroup = <FormGroup>{};
  isLoading: boolean = false;

  constructor(
    private readonly programClassificationService: ProgramClassificationService,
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
    this.getProgramClassificationData();
  }

  createForm(): void {
    this.classificationForm = this.formBuilder.group({
      name: new FormControl<string>('', [Validators.required]),
      color: new FormControl<string>('#000000', [Validators.required]),
    });
  }

  getProgramClassificationData(): void {
    this.isLoading = true;
    
    this.programClassificationService
      .getProgramClassificationData()
      .pipe(
        tap({
          next: (val: ObjectResultDTO<DropdownDTO>) => {
            this.classificationData = val.data.item;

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

  showProgramClassificationModal(action: ActionTypeKey, data?: DropdownDTO): void {
    this.classificationForm.reset();
    this.createForm();
    this.isClassificationActive = true;
    this.actionType = action;
    if (this.actionType === 'Edit') {
      this.classificationForm.patchValue({
        ...data
      });

      // For update data
      this.uniqueId = data?.uniqueId ? data?.uniqueId : '';
    }
  }

  closeProgramClassificationModal(): void {
    this.isClassificationActive = false;
    this.actionType = undefined;
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteProgramClassification(id: string): void {
    this.isLoading = true;

    this.programClassificationService
      .destroyProgramClassificationData(id)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Successfully deleted', 'success');

            this.getProgramClassificationData();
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
    const object: ProgramClassificationRequestBodyDTO = {
      ...this.classificationForm.value
    };

    if (this.actionType === 'Create') {
      this.programClassificationService
        .storeProgramClassificationData(object)
        .pipe(
          tap({
            next: (_) => {
              this.messageUtil.swalMessage('Successfully created', 'success');

              this.getProgramClassificationData();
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
      this.programClassificationService
        .updateProgramClassificationData(this.uniqueId, object)
        .pipe(
          tap({
            next: (_) => {
              this.messageUtil.swalMessage('Successfully updated', 'success');

              this.getProgramClassificationData();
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

    this.closeProgramClassificationModal();
  }
}

