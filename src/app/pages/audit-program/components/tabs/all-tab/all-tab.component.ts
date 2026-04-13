import { Component, OnDestroy, OnInit } from '@angular/core';
import { 
  faPencil,
  faTrash,
  faXmark,
  faAngleRight,
  faEye,
  faFileCircleQuestion,
  faPlus,
  faMinus,
  faArrowDown,
  faArrowUp,
  faBell,
  faInfoCircle
} from '@fortawesome/free-solid-svg-icons';
import { ExamineDTO } from '../../../dtos/examine.dto';
import { AuditProgramExamineEnum } from '../../../enums/audit-program-examine.enum';
import { AuditProgramConclusionEnum } from '../../../enums/audit-program-conclusion.enum';
import { AuditProgramStatusEnum } from '../../../enums/audit-program-status.enum';
import { AuditProgramService } from '../../../services/audit-program.service';
import { AuditProgramDTO } from '../../../dtos/audit-program.dto';
import { Subject, takeUntil, tap } from 'rxjs';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { SummaryNumberDTO, TeamsDropdownDTO } from '../../../dtos/summary-number.dto';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { Store } from '@ngrx/store';
import { AppStateDTO } from 'src/app/core/dtos/app-state.dto';
import { AuditProgramListFeatureState, initialStateAuditProgram } from 'src/app/shared/store/features/audit-program-list.feature';
import { MetaDTO, PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { PaginationParamsDTO } from 'src/app/core/dtos/pagination-params.dto';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { SummaryNumberService } from '../../../services/summary-number.service';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';
import { AuditProgramDashboardDTO } from '../../../dtos/audit-program-dashboard.dto';
import { onLoadAuditProgramList } from 'src/app/shared/store/actions/audit-program-list.action';
import { AuditProgramRequestBody } from '../../../dtos/audit-program-request-body.dto';
import { NotificationService } from 'src/app/core/services/notification.service';
import { ResponseMaster } from 'src/app/core/services/http.service';

@Component({
  selector: 'app-all-tab',
  templateUrl: './all-tab.component.html',
  styleUrls: ['./all-tab.component.css']
})
export class AllTabComponent implements OnInit, OnDestroy {

  faPencil = faPencil;
  faTrash = faTrash;
  faXmark = faXmark;
  faAngleRight = faAngleRight;
  faEye = faEye;
  faPlus = faPlus;
  faFileCircleQuestion = faFileCircleQuestion;
  faArrowDown = faArrowDown;
  faArrowUp = faArrowUp;
  faBell = faBell;
  faMinus = faMinus;
  faInfoCircle = faInfoCircle;

  private readonly unsubscribe$: Subject<void> = new Subject();

  isLoading: boolean = false;
  isReasonOfRejectModalActive: boolean = false;
  isProgramModalActive: boolean = false;
  isLoadingSelect: boolean = false;
  auditProgramForm: FormGroup = <FormGroup>{};
  paginationForm: FormGroup = <FormGroup>{};
  messageUtil: MessageUtil = new MessageUtil;
  auditProgramData: Array<AuditProgramDTO> = [];
  examinerForm!: FormArray<FormGroup>;
  summaryNumberList: Array<SummaryNumberDTO> = [];
  meta: MetaDTO = <MetaDTO>{};
  rowsPerPage: number = 10;
  role: string = '';
  auditProgramUniqueId: string = '';
  userInfo: SoeDTO = <SoeDTO>{};
  myProjectStatus: FormControl = new FormControl(false);
  fieldNameActive: string = '';
  reasonOfReject: FormControl = new FormControl<string>('', [Validators.required]);
  filterObject: { [key: string]: string | number } = {};
  targetNotification: Array<string> = [];

  examineDropdown: Array<ExamineDTO> = [
    {
      key: 'SUBSTANSIF',
      value: AuditProgramExamineEnum.SUBSTANSIF
    },
    {
      key: 'TEST_OF_CONTROL',
      value: AuditProgramExamineEnum.TEST_OF_CONTROL
    }
  ];
  filterList: Array<{ key: string; value: string }> = [
    {
      key: 'subject',
      value: 'Subject'
    },
    {
      key: 'number',
      value: 'No Pengujian'
    },
    {
      key: 'title',
      value: 'Judul Pengujian'
    },
    {
      key: 'examineType',
      value: 'Examine Type'
    },
    {
      key: 'examiner',
      value: 'Examiner'
    },
    {
      key: 'approvalStatus',
      value: 'Approval Status'
    },
    // {
    //   key: 'statusProgram',
    //   value: 'Status'
    // },
  ];
  memberDropdown: Array<TeamsDropdownDTO> = [];

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly summaryNumberService: SummaryNumberService,
    private readonly auditProgramService: AuditProgramService,
    private readonly store: Store<AppStateDTO>,
    private readonly localStorageService: LocalStorageService,
    private readonly notificationService: NotificationService,
  ) { }

  ngOnInit(): void {
    this.getRoleFromLocalStorage();
    this.getUserDataFromLocalStorage();
    this.createForm();
    this.initData();

    this.auditProgramForm.controls['summaryId'].valueChanges.subscribe((val: number) => {
      if (val) {
        const object = this.summaryNumberList.find((item : SummaryNumberDTO) => item.id === val) as SummaryNumberDTO;
        this.memberDropdown = object.teams;

        this.examinerForm.clear();
        const form = this.formBuilder.group({ personalNumber: new FormControl<string>('', [Validators.required]) });
        this.examinerForm.push(form);

        const memberArray = object.teams.filter((item: TeamsDropdownDTO) => item.personalNumber !== this.userInfo.personalNumber).map((item: TeamsDropdownDTO) => item.personalNumber) as Array<string>;
        this.targetNotification = [
          object.cae.personalNumber,
          object.supervisor.personalNumber,
          ...memberArray
        ];
      }
    });

    this.paginationForm.valueChanges.subscribe((val: PaginationParamsDTO) => {
      this.getAuditProgramData({
        ...val,
        ...this.filterObject
      });
    });

    this.myProjectStatus.valueChanges.subscribe((val) => {
      if (val) {
        this.getAuditProgramData({
          ...this.paginationForm.value,
          ...this.filterObject,
          page: 1,
          take: 10,
          project: this.userInfo.personalNumber
        });
      } else {
        delete this.filterObject['project'];
        this.getAuditProgramData({
          ...this.paginationForm.value,
          ...this.filterObject,
          page: 1,
          take: 10
        });
      }
    });
  }

  initData(): void {
    this.getAuditProgramData({
      ...this.paginationForm.value,
      role: this.role,
    });
    
    if (this.role === 'LEADER') {
      this.getSummaryNumberData({
        myProject: this.userInfo.personalNumber
      });
    }

    this.store
      .select('program')
      .pipe(
        tap((val: AuditProgramListFeatureState) => {
          this.auditProgramData = val.auditProgramListPaginated.data.item;
          this.meta = val.auditProgramListPaginated.meta;

          this.rowsPerPage = this.paginationForm.value.take;
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  getRoleFromLocalStorage(): void {
    const roleResult: any = { ...this.localStorageService.getData(LocalServiceConst.ROLE) };
    this.role = roleResult?.result.toUpperCase();
  }

  getUserDataFromLocalStorage(): void {
    const userInfo: any = { ...this.localStorageService.getData(LocalServiceConst.USER_INFO) };
    this.userInfo = JSON.parse(userInfo.result);
  }

  createForm(): void {
    this.auditProgramForm = this.formBuilder.group({
      summaryId: new FormControl<number | null>(null, [Validators.required]),
      number: new FormControl<number | null>(null, [Validators.required]),
      title: new FormControl<string>('', [Validators.required]),
      description: new FormControl<string>(''),
      // testResult: new FormControl<string>(''),
      plan: new FormControl<number | null>(null, [Validators.required]),
      examineType: new FormControl<keyof typeof AuditProgramExamineEnum | null>(null, [Validators.required]),
      conclusion: new FormControl<keyof typeof AuditProgramConclusionEnum | null>(null),
      status: new FormControl<keyof typeof AuditProgramStatusEnum | null>(null),
    });
    this.paginationForm = this.formBuilder.group({
      page: new FormControl<number>(1),
      take: new FormControl<number>(10),
      sorting: new FormControl<string>('createdAt'),
      orderBy: new FormControl<string>('desc'),
      role: new FormControl<string>(this.role),
    });
    this.examinerForm = this.formBuilder.array<FormGroup>([], Validators.required);

    const form = this.formBuilder.group({ personalNumber: new FormControl<string>('', [Validators.required]) });
    this.examinerForm.push(form);
  }

  getAuditProgramData(params: PaginationParamsDTO): void {
    this.isLoading = true;

    const { page, take, sorting, orderBy, ...filterObject } = params;
    this.filterObject = filterObject;

    this.auditProgramService
      .getAuditProgramData(params)
      .pipe(
        tap({
          next: (val: PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>) => {
            this.store.dispatch(onLoadAuditProgramList(val));
              
            this.isLoading = false;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;

            if (errorResponse) {
              if (errorResponse.statusCode === 404) {
                this.store.dispatch(onLoadAuditProgramList(initialStateAuditProgram));
              } else {
                if (errorResponse.status === 500) {
                  this.messageUtil.swalMessage('Server Error', 'error');
                } else {
                  this.messageUtil.swalMessage(errorResponse.message, 'error');
                }
              }
            } else {
              this.messageUtil.swalMessage('Server Error', 'error');
            }

            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  getSummaryNumberData(params: object): void {
    this.isLoadingSelect = true;

    this.summaryNumberService
      .getSummaryNumberData(params)
      .pipe(
        tap({
          next: (val: ObjectResultDTO<SummaryNumberDTO>) => {
            this.summaryNumberList = val.data.item;

            this.isLoadingSelect = false;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;
            this.isLoadingSelect = false;
            
            if (errorResponse) {
              if (errorResponse.statusCode === 404) {
                this.summaryNumberList = [];
              } else {
                if (errorResponse.status === 500) {
                  this.messageUtil.swalMessage('Server Error', 'error');
                } else {
                  this.messageUtil.swalMessage(errorResponse.message, 'error');
                }
              }
            } else {
              this.messageUtil.swalMessage('Server Error', 'error');
            }
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  updatePagination(params: PaginationParamsDTO): void {
    this.paginationForm.patchValue({
      page: params.page,
      take: params.take
    })
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  onSubmitData(): void {
    this.closeProgramModal();
    this.isLoading = true;

    const object: AuditProgramRequestBody = {
      ...this.auditProgramForm.value,
      conclusion: 'OPEN',
      status: 'OPEN',
      createdBy: this.userInfo.personalNumber,
      examiner: this.examinerForm.value.map((item: { personalNumber: string }) => item.personalNumber)
    };
    this.auditProgramService
      .storeAuditProgramData(object)
      .pipe(
        tap({
          next: async (val: ResponseMaster<'data', AuditProgramDTO>) => {
            this.auditProgramUniqueId = val.data.uniqueId;

            const personTargetNotification: Array<string> = this.targetNotification;

            await this.notificationService.postNotifications({
              message: this.userInfo.personalName + ' (' + this.role + ') has created Audit Summary with title ' + val.data.title,
              data: personTargetNotification,
              id: this.auditProgramUniqueId,
              userInfo: this.userInfo,
              role: this.role,
              path: '/audit-program/detail'
            });

            this.messageUtil.swalMessage('Successfully created', 'success');
            this.getAuditProgramData(this.paginationForm.value);
          },
          error: (error) => {
            this.messageUtil.swalMessage(error.error.message, 'error');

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
  deleteAuditProgram(id: string): void {
    this.isLoading = true;

    this.auditProgramService
      .destroyAuditProgramData(id)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Successfully deleted', 'success');

            this.paginationForm.patchValue({
              page: 1
            });
            this.getAuditProgramData(this.paginationForm.value);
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

  showProgramModal(): void {
    this.auditProgramForm.reset();
    this.isProgramModalActive = true;
  }

  closeProgramModal(): void {
    this.isProgramModalActive = false;
  }

  examinerBtnAction(index: number): void {
    if (this.examinerForm.length < this.memberDropdown.length && this.examinerForm.length < 3) {
      if (index === 0) {
        const form = this.formBuilder.group({ personalNumber: new FormControl<string>('', [Validators.required]) });
        this.examinerForm.push(form);
      } else {
        this.examinerForm.removeAt(index);
      }
    } else {
      if (index !== 0) {
        this.examinerForm.removeAt(index);
      }
    }
  }

  onSorting(field: string, orderBy: 'asc' | 'desc'): void {
    this.fieldNameActive = field + '-' + orderBy;
    this.paginationForm.patchValue({
      orderBy: orderBy,
      sorting: field
    });
  }

  showReasonOfRejectModal(reason: string): void {
    this.reasonOfReject.patchValue(reason);
    this.isReasonOfRejectModalActive = true;
  }

  closeReasonOfRejectModal(): void {
    this.isReasonOfRejectModalActive = false;
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to send email notification for this data?',
    icon: 'question',
  })
  sendEmailNotification(id: string): void {
    this.auditProgramService
      .sendEmailNotificationAuditProgram(id)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Send email has been successfully', 'success');
            this.isLoading = false;
          },
          error: (_) => {
            this.messageUtil.swalMessage('Send email failed', 'error');
            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }
}
