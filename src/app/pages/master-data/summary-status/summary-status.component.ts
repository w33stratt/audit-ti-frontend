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
import { SummaryStatusService } from './services/summary-status.service';
import { environment } from 'src/environments/environment.development';
import { SummaryStatusRequestBodyDTO } from './dtos/summary-status-request-body';
import { UploadFileService } from 'src/app/core/services/upload-file.service';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';

type ActionTypeKey = keyof typeof ActionTypeEnum;

@Component({
  selector: 'app-summary-status',
  templateUrl: './summary-status.component.html',
  styleUrls: ['./summary-status.component.css']
})
export class SummaryStatusComponent implements OnInit, OnDestroy {

  faPlus = faPlus;
  faPencil = faPencil;
  faFile = faFile;
  faTrash = faTrash;
  faXmark = faXmark;
  faAngleRight = faAngleRight;

  private readonly unsubscribe$: Subject<void> = new Subject();
  readonly showImageUrl: string = environment.mediaUrl + '/preview/';

  messageUtil: MessageUtil = new MessageUtil;
  summaryStatusData: Array<DropdownDTO> = [];
  isSummaryStatusActive: boolean = false;
  actionType: ActionTypeKey | undefined;
  uniqueId: string = '';
  summaryStatusForm: FormGroup = <FormGroup>{};
  isLoading: boolean = false;
  userInfo: SoeDTO = <SoeDTO>{};

  fileUrl!: string;
  selectedFile!: File;

  constructor(
    private readonly summaryStatusService: SummaryStatusService,
    private readonly formBuilder: FormBuilder,
    private readonly uploadFileService: UploadFileService,
    private readonly localStorageService: LocalStorageService,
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
    this.getSummaryStatusData();
    this.getUserDataFromLocalStorage();
  }

  createForm(): void {
    this.summaryStatusForm = this.formBuilder.group({
      name: new FormControl<string>('', [Validators.required]),
      color: new FormControl<string>('#000000', [Validators.required]),
      icon: new FormControl<string>('', [Validators.required]),
    });
  }

  getUserDataFromLocalStorage(): void {
    const userInfo: any = { ...this.localStorageService.getData(LocalServiceConst.USER_INFO) };
    this.userInfo = JSON.parse(userInfo?.result);
  }

  getSummaryStatusData(): void {
    this.isLoading = true;
    
    this.summaryStatusService
      .getSummaryStatusData()
      .pipe(
        tap({
          next: (val: ObjectResultDTO<DropdownDTO>) => {
            this.summaryStatusData = val.data.item;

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

  showStatusModal(action: ActionTypeKey, data?: DropdownDTO): void {
    this.summaryStatusForm.reset();
    this.fileUrl = '';
    this.createForm();
    this.isSummaryStatusActive = true;
    this.actionType = action;
    if (this.actionType === 'Edit') {
      this.fileUrl = this.showImageUrl + data?.icon;
      this.summaryStatusForm.patchValue({
        ...data
      });

      // For update data
      this.uniqueId = data?.uniqueId ? data?.uniqueId : '';
    }
  }

  closeStatusModal(): void {
    this.isSummaryStatusActive = false;
    this.actionType = undefined;
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteSummaryStatus(id: string): void {
    this.isLoading = true;

    this.summaryStatusService
      .destroySummaryStatusData(id)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Successfully deleted', 'success');

            this.getSummaryStatusData();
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
    this.isSummaryStatusActive = false;

    if (this.selectedFile) {
      const formData = new FormData();
        formData.append('file', this.selectedFile, this.summaryStatusForm.value.icon);
        formData.append('projectName', 'audit-ti');
        formData.append('projectUser', this.userInfo.personalName);
        formData.append('publicStatus', 'public');
    
        this.uploadFileService
          .storeData(formData)
          .pipe(
            tap({
              next: (val) => {
                this.postSummaryStatus(val.file.filename);
              },
              error: (_) => {
                this.messageUtil.swalMessage('Create data failed', 'error');
    
                this.isLoading = false;
              }
            }),
            takeUntil(this.unsubscribe$)
          )
          .subscribe();
    } else {
      this.postSummaryStatus();
    }
  }

  postSummaryStatus(fileName?: string): void {
    const object: SummaryStatusRequestBodyDTO = {
      ...this.summaryStatusForm.value,
      icon: fileName ? fileName : this.summaryStatusForm.value.icon
    };

    if (this.actionType === 'Create') {
      this.summaryStatusService
        .storeSummaryStatusData(object)
        .pipe(
          tap({
            next: (_) => {
              this.messageUtil.swalMessage('Successfully created', 'success');

              this.getSummaryStatusData();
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
      this.summaryStatusService
        .updateSummaryStatusData(this.uniqueId, object)
        .pipe(
          tap({
            next: (_) => {
              this.messageUtil.swalMessage('Successfully updated', 'success');

              this.getSummaryStatusData();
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
  }

  onFileChange(event: any): void {
    const fileInput = event.target;
    const file = fileInput.files?.[0];

    const allowedExtension = ['png', 'jpeg', 'jpg'];
    const extension = file.name.split('.')[file.name.split('.')?.length - 1];
    const size = file.size;

    if (allowedExtension.includes(extension)) {
      if (size <= 3000000) {
        this.selectedFile = file;
        this.summaryStatusForm.patchValue({
          icon: file.name
        });
        this.fileUrl = URL.createObjectURL(file);
      } else {
        this.messageUtil.swalMessage('File size must be less than 3 MB', 'warning');
      }
    } else {
      this.messageUtil.swalMessage('Please, upload SVG files', 'warning');
    }
  }
}
