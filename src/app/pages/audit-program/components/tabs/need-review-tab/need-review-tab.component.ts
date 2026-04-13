import { Component, OnDestroy, OnInit } from '@angular/core';
import { 
  faPencil,
  faTrash,
  faEye,
  faFileCircleQuestion,
  faArrowDown,
  faArrowUp,
  faInfoCircle,
  faXmark
} from '@fortawesome/free-solid-svg-icons';
import { AuditProgramService } from '../../../services/audit-program.service';
import { Subject, takeUntil, tap } from 'rxjs';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { AuditProgramListFeatureState, initialStateAuditProgram } from 'src/app/shared/store/features/audit-program-list.feature';
import { AuditProgramDTO } from '../../../dtos/audit-program.dto';
import { AppStateDTO } from 'src/app/core/dtos/app-state.dto';
import { Store } from '@ngrx/store';
import { PaginationParamsDTO } from 'src/app/core/dtos/pagination-params.dto';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MetaDTO, PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { AuditProgramDashboardDTO } from '../../../dtos/audit-program-dashboard.dto';
import { onLoadNeedReviewList } from 'src/app/shared/store/actions/audit-program-list.action';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';

@Component({
  selector: 'app-need-review-tab',
  templateUrl: './need-review-tab.component.html',
  styleUrls: ['./need-review-tab.component.css']
})
export class NeedReviewTabComponent implements OnInit, OnDestroy {

  faPencil = faPencil;
  faTrash = faTrash;
  faEye = faEye;
  faFileCircleQuestion = faFileCircleQuestion;
  faArrowDown = faArrowDown;
  faArrowUp = faArrowUp;
  faInfoCircle = faInfoCircle;
  faXmark = faXmark;

  private readonly unsubscribe$: Subject<void> = new Subject();

  isLoading: boolean = false;
  messageUtil: MessageUtil = new MessageUtil;
  needReviewData: Array<AuditProgramDTO> = [];
  paginationForm: FormGroup = <FormGroup>{};
  meta: MetaDTO = <MetaDTO>{};
  rowsPerPage: number = 10;
  myProjectStatus: FormControl = new FormControl(false);
  userInfo: SoeDTO = <SoeDTO>{};
  role: string = '';
  fieldNameActive: string = '';
  filterObject: { [key: string]: string | number } = {};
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
    // {
    //   key: 'statusProgram',
    //   value: 'Status'
    // },
  ];

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly auditProgramService: AuditProgramService,
    private readonly store: Store<AppStateDTO>,
    private readonly localStorageService: LocalStorageService,
  ) { }

  ngOnInit(): void {
    this.createForm();
    this.initData();

    this.paginationForm.valueChanges.subscribe((val: PaginationParamsDTO) => {
      this.getNeedReviewData({
        ...val,
        ...this.filterObject
      });
    });

    this.myProjectStatus.valueChanges.subscribe((val) => {
      if (val) {
        this.getNeedReviewData({
          ...this.paginationForm.value,
          ...this.filterObject,
          page: 1,
          take: 10,
          project: this.userInfo.personalNumber
        });
      } else {
        delete this.filterObject['project'];
        this.getNeedReviewData({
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

    this.getNeedReviewData({
      ...this.paginationForm.value,
      role: this.role,
    });

    this.store
      .select('program')
      .pipe(
        tap((val: AuditProgramListFeatureState) => {
          this.needReviewData = val.needReviewListPaginated.data.item;
          this.meta = val.needReviewListPaginated.meta;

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
    this.paginationForm = this.formBuilder.group({
      page: new FormControl<number>(1),
      take: new FormControl<number>(10),
      sorting: new FormControl<string>('createdAt'),
      orderBy: new FormControl<string>('desc'),
    });
  }

  getNeedReviewData(params: PaginationParamsDTO): void {
    this.isLoading = true;

    const { page, take, sorting, orderBy, ...filterObject } = params;
    this.filterObject = filterObject;

    this.auditProgramService
      .getAuditProgramData({
        ...params,
        status: 'NEED_REVIEW'
      })
      .pipe(
        tap({
          next: (val: PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>) => {
            this.store.dispatch(onLoadNeedReviewList(val));
              
            this.isLoading = false;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;

            if (errorResponse) {
              if (errorResponse.statusCode === 404) {
                this.store.dispatch(onLoadNeedReviewList(initialStateAuditProgram));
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
