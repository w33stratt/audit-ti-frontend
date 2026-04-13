import { Component, OnDestroy, OnInit } from '@angular/core';
import { 
  faPencil,
  faTrash,
  faEye,
  faFileCircleQuestion,
  faPlus,
  faArrowDown,
  faArrowUp,
  faInfoCircle,
  faXmark,
  faBell
} from '@fortawesome/free-solid-svg-icons';
import { Subject, takeUntil, tap } from 'rxjs';
import { AuditFindingDTO } from '../../../dtos/audit-finding.dto';
import { Store } from '@ngrx/store';
import { AppStateDTO } from 'src/app/core/dtos/app-state.dto';
import { 
  AuditFindingListFeatureState, 
  initialStateAuditFinding 
} from 'src/app/shared/store/features/audit-finding-list.feature';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { AuditFindingService } from '../../../services/audit-finding.service';
import { PaginationParamsDTO } from 'src/app/core/dtos/pagination-params.dto';
import { MetaDTO, PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { AuditFindingDashboardDTO } from '../../../dtos/audit-finding-dashboard.dto';
import { onLoadAuditFindingList } from 'src/app/shared/store/actions/audit-finding-list.action';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';

@Component({
  selector: 'app-audit-finding-tab',
  templateUrl: './audit-finding-tab.component.html',
  styleUrls: ['./audit-finding-tab.component.css']
})
export class AuditFindingTabComponent implements OnInit, OnDestroy {

  faFileCircleQuestion = faFileCircleQuestion;
  faEye = faEye;
  faPencil = faPencil;
  faTrash = faTrash;
  faPlus = faPlus;
  faArrowDown = faArrowDown;
  faArrowUp = faArrowUp;
  faInfoCircle = faInfoCircle;
  faXmark = faXmark;
  faBell = faBell;

  private readonly unsubscribe$: Subject<void> = new Subject();

  isLoading: boolean = false;
  auditFindingData: Array<AuditFindingDTO> = [];
  messageUtil: MessageUtil = new MessageUtil;
  paginationForm: FormGroup = <FormGroup>{};
  meta: MetaDTO = <MetaDTO>{};
  rowsPerPage: number = 10;
  role: string = '';
  userInfo: SoeDTO = <SoeDTO>{};
  myProjectStatus: FormControl = new FormControl(false);
  fieldNameActive: string = '';
  filterObject: { [key: string]: string | number } = {};
  reasonOfReject: FormControl = new FormControl<string>('', [Validators.required]);
  isReasonOfRejectModalActive: boolean = false;
  status: 'UNDER_REVIEW' | 'NEED_APPROVED' | undefined;

  filterList: Array<{ key: string; value: string }> = [
    {
      key: 'subject',
      value: 'Subject'
    },
    {
      key: 'title',
      value: 'Judul Temuan'
    },
    {
      key: 'classification name',
      value: 'Classification'
    },
    {
      key: 'sub classification name',
      value: 'Sub Classification'
    },
    // {
    //   key: 'open',
    //   value: 'Open'
    // },
    // {
    //   key: 'close',
    //   value: 'Close'
    // },
    {
      key: 'value',
      value: 'Value'
    },
    {
      key: 'auditee name',
      value: 'Auditee Dinas'
    },
    {
      key: 'Auditee Person',
      value: 'Auditee Person'
    },
    {
      key: 'statusAuditFinding',
      value: 'Status'
    },
    // {
    //   key: 'last progress',
    //   value: 'Last Progress'
    // },
  ];

  constructor(
    private readonly store: Store<AppStateDTO>,
    private readonly auditFindingService: AuditFindingService,
    private readonly formBuilder: FormBuilder,
    private readonly localStorageService: LocalStorageService,
  ) {}

  ngOnInit(): void {
    this.getRoleFromLocalStorage();
    this.getUserDataFromLocalStorage();
    this.createForm();
    this.initData();

    this.paginationForm.valueChanges.subscribe((val: PaginationParamsDTO) => {
      this.getAuditFindingData({
        ...val,
        ...this.filterObject
      });
    });
    this.myProjectStatus.valueChanges.subscribe((val) => {
      if (val) {
        this.getAuditFindingData({
          ...this.paginationForm.value,
          ...this.filterObject,
          page: 1,
          take: 10,
          project: this.userInfo.personalNumber
        });
      } else {
        delete this.filterObject['project'];
        this.getAuditFindingData({
          ...this.paginationForm.value,
          ...this.filterObject,
          page: 1,
          take: 10
        });
      }
    });
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  initData(): void {
    if (this.role === 'AUDITEE') {
      this.myProjectStatus.patchValue(true);
    } else {
      this.filterList = [
        ...this.filterList,
        {
          key: 'approvalStatus',
          value: 'Approval Status'
        },
        {
          key: 'realizationValue',
          value: 'Realization Value'
        }
      ];
    }

    if (this.myProjectStatus.value) {
      this.getAuditFindingData({
        ...this.paginationForm.value,
        project: this.userInfo.personalNumber
      });
    } else {
      this.getAuditFindingData(this.paginationForm.value);
    }

    this.store
      .select('finding')
      .pipe(
        tap((val: AuditFindingListFeatureState) => {
          this.auditFindingData = val.auditFindingListPaginated.data.item;
          this.meta = val.auditFindingListPaginated.meta;

          this.rowsPerPage = this.paginationForm.value.take;
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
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
    this.paginationForm = this.formBuilder.group({
      page: new FormControl<number>(1),
      take: new FormControl<number>(10),
      sorting: new FormControl<string>('createdAt'),
      orderBy: new FormControl<string>('desc'),
      role: new FormControl<string>(this.role),
    });
  }

  getAuditFindingData(params: PaginationParamsDTO): void {
    this.isLoading = true;

    const { page, take, sorting, orderBy, ...filterObject } = params;
    this.filterObject = filterObject;

    this.auditFindingService
      .getAuditFindingData(params)
      .pipe(
        tap({
          next: (val: PaginationDTO<AuditFindingDTO, AuditFindingDashboardDTO>) => {
            this.store.dispatch(onLoadAuditFindingList(val));

            this.isLoading = false;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;

            if (errorResponse) {
              if (errorResponse.statusCode === 404) {
                this.store.dispatch(onLoadAuditFindingList(initialStateAuditFinding));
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
      .subscribe()
  }

  updatePagination(params: PaginationParamsDTO): void {
    this.paginationForm.patchValue({
      page: params.page,
      take: params.take
    })
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteAuditFinding(id: string): void {
    this.isLoading = true;

    this.auditFindingService
      .destroyAuditFindingData(id)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Successfully deleted', 'success');

            this.paginationForm.patchValue({
              page: 1
            });
            this.getAuditFindingData(this.paginationForm.value);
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

  onBtnFilter(status?: 'UNDER_REVIEW' | 'NEED_APPROVED'): void {
    this.status = status;
    if (status) {
      this.getAuditFindingData({
        ...this.paginationForm.value,
        page: 1,
        status: status
      });
    } else {
      this.getAuditFindingData({
        ...this.paginationForm.value,
        page: 1
      });
    }
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to send email notification for this data?',
    icon: 'question',
  })
  sendEmailNotification(id: string): void {
    this.auditFindingService
      .sendEmailNotificationAuditFinding(id)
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
