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
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';
import { ProgramSubclassificationRequestBodyDTO } from './dtos/program-subclassification-request-body.dto';
import { ProgramSubclassificationService } from './services/program-subclassification.service';
import { ProgramClassificationService } from '../program-classification/services/program-classification.service';

type ActionTypeKey = keyof typeof ActionTypeEnum;

@Component({
  selector: 'app-program-subclassification',
  templateUrl: './program-subclassification.component.html',
  styleUrls: ['./program-subclassification.component.css']
})
export class ProgramSubclassificationComponent implements OnInit, OnDestroy {

  faPlus = faPlus;
  faPencil = faPencil;
  faFile = faFile;
  faTrash = faTrash;
  faXmark = faXmark;
  faAngleRight = faAngleRight;

  private readonly unsubscribe$: Subject<void> = new Subject();

  messageUtil: MessageUtil = new MessageUtil;
  subclassificationData: Array<DropdownDTO> = [];
  classificationData: Array<DropdownDTO> = [];
  isClassificationActive: boolean = false;
  actionType: ActionTypeKey | undefined;
  uniqueId: string = '';
  subclassificationForm: FormGroup = <FormGroup>{};
  isLoading: boolean = false;
  selectedClass: FormControl = new FormControl<string>('');

  constructor(
    private readonly programClassificationService: ProgramClassificationService,
    private readonly programSubclassificationService: ProgramSubclassificationService,
    private readonly formBuilder: FormBuilder,
  ) { }

  ngOnInit(): void {
    this.createForm();
    this.initData();

    this.selectedClass.valueChanges.subscribe((val: string) => {
      this.getProgramSubclassificationData(val);
    })
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  initData(): void {
    this.getProgramClassificationData();
    this.getProgramSubclassificationData();
  }

  createForm(): void {
    this.subclassificationForm = this.formBuilder.group({
      name: new FormControl<string>('', [Validators.required]),
      color: new FormControl<string>('#000000', [Validators.required]),
      findingClassId: new FormControl<number | null>(null, [Validators.required]),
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

  getProgramSubclassificationData(name?: string): void {
    this.isLoading = true;
    
    this.programSubclassificationService
      .getProgramSubclassificationData({
        name: name
      })
      .pipe(
        tap({
          next: (val: ObjectResultDTO<DropdownDTO>) => {
            this.subclassificationData = val.data.item;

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

  showProgramSubclassificationModal(action: ActionTypeKey, data?: DropdownDTO): void {
    this.subclassificationForm.reset();
    this.createForm();
    this.isClassificationActive = true;
    this.actionType = action;
    if (this.actionType === 'Edit') {
      this.subclassificationForm.patchValue({
        ...data
      });

      // For update data
      this.uniqueId = data?.uniqueId ? data?.uniqueId : '';
    }
  }

  closeProgramSubclassificationModal(): void {
    this.isClassificationActive = false;
    this.actionType = undefined;
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteProgramSubclassification(id: string): void {
    this.isLoading = true;

    this.programSubclassificationService
      .destroyProgramSubclassificationData(id)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Successfully deleted', 'success');

            this.getProgramSubclassificationData();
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
    const object: ProgramSubclassificationRequestBodyDTO = {
      ...this.subclassificationForm.value
    };

    if (this.actionType === 'Create') {
      this.programSubclassificationService
        .storeProgramSubclassificationData(object)
        .pipe(
          tap({
            next: (_) => {
              this.messageUtil.swalMessage('Successfully created', 'success');

              this.getProgramSubclassificationData();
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
      this.programSubclassificationService
        .updateProgramSubclassificationData(this.uniqueId, object)
        .pipe(
          tap({
            next: (_) => {
              this.messageUtil.swalMessage('Successfully updated', 'success');

              this.getProgramSubclassificationData();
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

    this.closeProgramSubclassificationModal();
  }

  resetFilter(): void {
    this.selectedClass.reset();
  }
}
