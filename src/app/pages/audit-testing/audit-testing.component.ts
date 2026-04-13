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
import { Subject, takeUntil, tap } from 'rxjs';
import { AuditProgramService } from '../audit-program/services/audit-program.service';
import { PaginationParamsDTO } from 'src/app/core/dtos/pagination-params.dto';
import { MetaDTO, PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { AuditProgramDTO } from '../audit-program/dtos/audit-program.dto';
import { AuditProgramDashboardDTO } from '../audit-program/dtos/audit-program-dashboard.dto';
import { AppStateDTO } from 'src/app/core/dtos/app-state.dto';
import { Store } from '@ngrx/store';
import { onLoadAuditTestingList } from 'src/app/shared/store/actions/audit-program-list.action';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';
import { AuditProgramListFeatureState, initialStateAuditProgram } from 'src/app/shared/store/features/audit-program-list.feature';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-audit-testing',
  templateUrl: './audit-testing.component.html',
  styleUrls: ['./audit-testing.component.css']
})
export class AuditTestingComponent implements OnInit, OnDestroy {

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

  paginationForm: FormGroup = <FormGroup>{};
  auditTestingData: Array<AuditProgramDTO> = [];
  auditTestingDashboard: AuditProgramDashboardDTO = <AuditProgramDashboardDTO>{};
  meta: MetaDTO = <MetaDTO>{};
  rowsPerPage: number = 10;
  isLoading: boolean = false;
  messageUtil: MessageUtil = new MessageUtil;
  fieldNameActive: string = '';
  userInfo: SoeDTO = <SoeDTO>{};
  role: string = '';
  filterObject: { [key: string]: string | number } = {};
  myProjectStatus: FormControl = new FormControl(false);
  reasonOfReject: FormControl = new FormControl<string>('', [Validators.required]);
  isReasonOfRejectModalActive: boolean = false;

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
    {
      key: 'statusProgram',
      value: 'Status'
    },
    {
      key: 'conclusion',
      value: 'Conclusion'
    },
  ];

  constructor(
    private readonly auditProgramService: AuditProgramService,
    private readonly store: Store<AppStateDTO>,
    private readonly localStorageService: LocalStorageService,
    private readonly formBuilder: FormBuilder,
  ) { }

  ngOnInit(): void {
    this.createForm();
    this.initData();

    this.paginationForm.valueChanges.subscribe((val: PaginationParamsDTO) => {
      this.getAuditTestingData({
        ...val,
        ...this.filterObject
      });
    });

    this.myProjectStatus.valueChanges.subscribe((val) => {
      if (val) {
        this.getAuditTestingData({
          ...this.paginationForm.value,
          ...this.filterObject,
          page: 1,
          take: 10,
          project: this.userInfo.personalNumber
        });
      } else {
        delete this.filterObject['project'];
        this.getAuditTestingData({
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

    this.getAuditTestingData({
      ...this.paginationForm.value,
      role: this.role,
    });

    this.store
      .select('program')
      .pipe(
        tap((val: AuditProgramListFeatureState) => {
          this.auditTestingData = val.auditTestingListPaginated.data.item;
          this.auditTestingDashboard = val.auditTestingListPaginated.data.dashboard;
          this.meta = val.auditTestingListPaginated.meta;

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

  createForm(): void {
    this.paginationForm = this.formBuilder.group({
      page: new FormControl<number>(1),
      take: new FormControl<number>(10),
      sorting: new FormControl<string>('createdAt'),
      orderBy: new FormControl<string>('desc'),
    });
  }

  getRoleFromLocalStorage(): void {
    const roleResult: any = { ...this.localStorageService.getData(LocalServiceConst.ROLE) };
    this.role = roleResult?.result.toUpperCase();
  }

  getUserDataFromLocalStorage(): void {
    const userInfo: any = { ...this.localStorageService.getData(LocalServiceConst.USER_INFO) };
    this.userInfo = JSON.parse(userInfo.result);
  }

  getAuditTestingData(params: PaginationParamsDTO): void {
    this.isLoading = true;

    // const { page, take, sorting, orderBy, ...filterObject } = params;
    // this.filterObject = filterObject;

    this.auditProgramService
      .getAuditProgramData({
        ...params,
        status: 'TESTING'
      })
      .pipe(
        tap({
          next: (val: PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>) => {
            this.store.dispatch(onLoadAuditTestingList(val));
              
            this.isLoading = false;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;
            
            if (errorResponse) {
              if (errorResponse.statusCode === 404) {
                this.store.dispatch(onLoadAuditTestingList(initialStateAuditProgram));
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

  updatePagination(params: PaginationParamsDTO): void {
    this.paginationForm.patchValue({
      page: params.page,
      take: params.take
    })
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
}
