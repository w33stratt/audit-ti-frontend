import { Component, OnDestroy, OnInit } from '@angular/core';
import { 
  faPlus,
  faPencil,
  faTrash,
  faXmark,
  faAngleRight,
  faEye,
  faBell,
  faFileCircleQuestion,
  faArrowDown,
  faArrowUp
} from '@fortawesome/free-solid-svg-icons';
import { Subject, takeUntil, tap } from 'rxjs';
import { AuditSummaryService } from './services/audit-summary.service';
import { AuditSummaryDTO } from './dtos/audit-summary.dto';
import { AuditSummaryDashboardDTO } from './dtos/audit-summary-dashboard.dto';
import { MetaDTO, PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { Store } from '@ngrx/store';
import { AuditSummaryListFeatureState, initialStateAuditSummary } from '../../shared/store/features/audit-summary-list.feature';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { onLoadAuditSummaryList } from 'src/app/shared/store/actions/audit-summary-list.action';
import { AppStateDTO } from 'src/app/core/dtos/app-state.dto';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { PaginationParamsDTO } from 'src/app/core/dtos/pagination-params.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';

@Component({
  selector: 'app-audit-summary',
  templateUrl: './audit-summary.component.html',
  styleUrls: ['./audit-summary.component.css']
})
export class AuditSummaryComponent implements OnInit, OnDestroy {

  faPlus = faPlus;
  faPencil = faPencil;
  faTrash = faTrash;
  faXmark = faXmark;
  faAngleRight = faAngleRight;
  faEye = faEye;
  faFileCircleQuestion = faFileCircleQuestion;
  faArrowDown = faArrowDown;
  faArrowUp = faArrowUp;
  faBell = faBell;

  private readonly unsubscribe$: Subject<void> = new Subject();

  isLoading: boolean = false;
  messageUtil: MessageUtil = new MessageUtil;
  paginationForm: FormGroup = <FormGroup>{};
  meta: MetaDTO = <MetaDTO>{};
  rowsPerPage: number = 10;
  userInfo: SoeDTO = <SoeDTO>{};
  role: string = '';
  myProjectStatus: FormControl = new FormControl(false);
  fieldNameActive: string = '';
  filterObject: { [key: string]: string | number } = {};

  filterList: Array<{ key: string; value: string }> = [
    {
      key: 'noSuratTugas',
      value: 'No Surat Tugas'
    },
    {
      key: 'subject',
      value: 'Subject'
    },
    {
      key: 'auditeeUnit',
      value: 'Auditee Unit'
    },
    {
      key: 'category name',
      value: 'Category'
    },
    {
      key: 'status name',
      value: 'Status'
    },
    {
      key: 'type',
      value: 'Type'
    },
    {
      key: 'planStart',
      value: 'Plan Start'
    },
    {
      key: 'planEnd',
      value: 'Plan End'
    },
    {
      key: 'actualStart',
      value: 'Actual Start'
    },
    {
      key: 'actualFinish',
      value: 'Actual Finish'
    },
    {
      key: 'supervisor',
      value: 'Supervisor'
    },
    {
      key: 'leader',
      value: 'Team Lead'
    },
    {
      key: 'member',
      value: 'Team Member'
    },
  ];

  auditSummaryData: Array<AuditSummaryDTO> = [];
  auditSummaryDashboard: AuditSummaryDashboardDTO = <AuditSummaryDashboardDTO>{};

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly auditSummaryService: AuditSummaryService,
    private readonly localStorageService: LocalStorageService,
    private readonly store: Store<AppStateDTO>,
  ) { }

  ngOnInit(): void {
    this.createForm();
    this.initData();

    this.paginationForm.valueChanges.subscribe((val: PaginationParamsDTO) => {
      this.getAuditSummaryData({
        ...val,
        ...this.filterObject
      });
    });

    this.myProjectStatus.valueChanges.subscribe((val) => {
      if (val) {
        this.getAuditSummaryData({
          ...this.paginationForm.value,
          ...this.filterObject,
          page: 1,
          take: 10,
          project: this.userInfo.personalNumber
        });
      } else {
        delete this.filterObject['project'];
        this.getAuditSummaryData({
          ...this.paginationForm.value,
          ...this.filterObject,
          page: 1,
          take: 10
        });
      }
    });
  }

  initData(): void {
    this.getRoleFromLocalStorage();
    this.getUserDataFromLocalStorage();
    this.getAuditSummaryData(this.paginationForm.value);

    this.store
      .select('summary')
      .pipe(
        tap((val: AuditSummaryListFeatureState) => {
          this.auditSummaryData = val.auditSummaryListPaginated.data.item;
          this.auditSummaryDashboard = val.auditSummaryListPaginated.data.dashboard;
          this.meta = val.auditSummaryListPaginated.meta;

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
    this.role = roleResult.result.toUpperCase();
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
    });
  }

  updatePagination(params: PaginationParamsDTO): void {
    this.paginationForm.patchValue({
      page: params.page,
      take: params.take
    })
  }

  getAuditSummaryData(params: PaginationParamsDTO): void {
    this.isLoading = true;

    const { page, take, sorting, orderBy, ...filterObject } = params;
    this.filterObject = filterObject;

    this.auditSummaryService
      .getAuditSummaryData(params)
      .pipe(
        tap({
          next: (val: PaginationDTO<AuditSummaryDTO, AuditSummaryDashboardDTO>) => {
            this.store.dispatch(onLoadAuditSummaryList(val));
            
            this.isLoading = false;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;

            if (errorResponse) {
              if (errorResponse.statusCode === 404) {
                this.store.dispatch(onLoadAuditSummaryList(initialStateAuditSummary));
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

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteAuditSummary(id: string): void {
    this.isLoading = true;

    this.auditSummaryService
      .destroyAuditSummaryData(id)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Successfully deleted', 'success');

            this.paginationForm.patchValue({
              page: 1
            });
            this.getAuditSummaryData(this.paginationForm.value);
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

  updateNotification(): void {
    this.isLoading = true;
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to send email notification for this data?',
    icon: 'question',
  })
  sendEmailNotification(id: string): void {
    this.auditSummaryService
      .sendEmailNotificationAuditSummary(id)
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
