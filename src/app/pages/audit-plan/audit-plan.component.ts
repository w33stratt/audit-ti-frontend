import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  faPlus,
  faPencil,
  faFile,
  faTrash,
  faXmark,
  faAngleRight,
  faArrowDown,
  faArrowUp
} from '@fortawesome/free-solid-svg-icons';
import { AuditPlanCategoryEnum } from './enums/audit-plan-category.enum';
import { AuditPlanPeriodEnum } from './enums/audit-plan-period.enum';
import { AuditPlanStatusEnum } from './enums/audit-plan-status.enum';
import { ActionTypeEnum } from 'src/app/core/enums/action-type.enum';
import { AuditPlanService } from './services/audit-plan.service';
import { AuditPlanDTO } from './dtos/audit-plan.dto';
import { Subject, takeUntil, tap } from 'rxjs';
import { AuditPlanRequestBody } from './dtos/audit-plan-request-body.dto';
import { MetaDTO, PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { AuditPlanListFeatureState, initialStateAuditPlan } from '../../shared/store/features/audit-plan-list.feature';
import { Store } from '@ngrx/store';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { AuditPlanDashboardDTO } from './dtos/audit-plan-dashboard.dto';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { onLoadAuditPlanList, onSelectedAuditPlan } from 'src/app/shared/store/actions/audit-plan-list.action';
import { AppStateDTO } from 'src/app/core/dtos/app-state.dto';
import { PaginationParamsDTO } from 'src/app/core/dtos/pagination-params.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { AuditPlanPeriodDTO } from './dtos/audit-plan-period.dto';
import { AuditPlanCategoryDTO } from './dtos/audit-plan-category.dto';
import { AuditPlanStatusDTO } from './dtos/audit-plan-status.dto';

type ActionTypeKey = keyof typeof ActionTypeEnum;

@Component({
  selector: 'app-audit-plan',
  templateUrl: './audit-plan.component.html',
  styleUrls: ['./audit-plan.component.css']
})
export class AuditPlanComponent implements OnInit, OnDestroy {

  faPlus = faPlus;
  faPencil = faPencil;
  faFile = faFile;
  faTrash = faTrash;
  faXmark = faXmark;
  faAngleRight = faAngleRight;
  faArrowDown = faArrowDown;
  faArrowUp = faArrowUp;

  private readonly unsubscribe$: Subject<void> = new Subject();
  readonly currentYear: Date = new Date();
  
  isPlanModalActive: boolean = false;
  auditPlanForm: FormGroup = <FormGroup>{};
  paginationForm: FormGroup = <FormGroup>{};
  actionType: ActionTypeKey | undefined;
  uniqueId: string = '';
  isLoading: boolean = false;
  messageUtil: MessageUtil = new MessageUtil;
  meta: MetaDTO = <MetaDTO>{};
  rowsPerPage: number = 10;
  role: string = '';
  userInfo: SoeDTO = <SoeDTO>{};
  fieldNameActive: string = '';
  myProjectStatus: FormControl = new FormControl(false);
  auditPlanEditData: AuditPlanDTO = <AuditPlanDTO>{};
  filterObject: { [key: string]: string | number } = {};
  yearSelected: number | string = '';

  periodDropdown: Array<AuditPlanPeriodDTO> = [
    {
      key: 'Q1',
      value: AuditPlanPeriodEnum.Q1
    },
    {
      key: 'Q2',
      value: AuditPlanPeriodEnum.Q2
    },
    {
      key: 'Q3',
      value: AuditPlanPeriodEnum.Q3
    },
    {
      key: 'Q4',
      value: AuditPlanPeriodEnum.Q4
    }
  ];
  categoryDropdown: Array<AuditPlanCategoryDTO> = [
    {
      key: 'AUDIT_PLAN',
      value: AuditPlanCategoryEnum.AUDIT_PLAN
    },
    {
      key: 'AUDIT_REQUEST',
      value: AuditPlanCategoryEnum.AUDIT_REQUEST
    }
  ];
  statusDropdown: Array<AuditPlanStatusDTO> = [
    {
      key: 'PENDING',
      value: AuditPlanStatusEnum.PENDING
    },
    {
      key: 'RELEASE',
      value: AuditPlanStatusEnum.RELEASE
    }
  ];
  filterList: Array<{ key: string; value: string }> = [
    {
      key: 'auditNum',
      value: 'Audit Number'
    },
    {
      key: 'subject',
      value: 'Subject'
    },
    {
      key: 'objective',
      value: 'Objective'
    },
    {
      key: 'period',
      value: 'Period'
    },
    {
      key: 'category',
      value: 'Type'
    },
    {
      key: 'status',
      value: 'Status'
    }
  ];

  auditPlanData: Array<AuditPlanDTO> = [];
  auditPlanDashboard: AuditPlanDashboardDTO = <AuditPlanDashboardDTO>{};

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly router: Router,
    private readonly auditPlanService: AuditPlanService,
    private readonly store: Store<AppStateDTO>,
    private readonly localStorageService: LocalStorageService,
  ) { }

  ngOnInit(): void {
    this.createForm();
    this.initData();

    this.paginationForm.valueChanges.subscribe((val: PaginationParamsDTO) => {
      this.getAuditPlanData({
        ...val,
        ...this.filterObject
      });
    });

    this.myProjectStatus.valueChanges.subscribe((val) => {
      if (val) {
        this.getAuditPlanData({
          ...this.paginationForm.value,
          ...this.filterObject,
          page: 1,
          take: 10,
          project: this.userInfo.personalNumber
        });
      } else {
        delete this.filterObject['project'];
        this.getAuditPlanData({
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
    this.getRoleFromLocalStorage();
    this.getUserDataFromLocalStorage();
    this.getAuditPlanData(this.paginationForm.value);

    this.store
      .select('plan')
      .pipe(
        tap((val: AuditPlanListFeatureState) => {
          this.auditPlanData = val.auditPlanListPaginated.data.item;
          this.auditPlanDashboard = val.auditPlanListPaginated.data.dashboard;
          this.meta = val.auditPlanListPaginated.meta;
          
          this.rowsPerPage = this.paginationForm.value.take;
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  getRoleFromLocalStorage(): void {
    const roleResult: any = { ...this.localStorageService.getData(LocalServiceConst.ROLE) };
    this.role = roleResult.result.toUpperCase();
  }

  getUserDataFromLocalStorage(): void {
    const userInfo: any = { ...this.localStorageService.getData(LocalServiceConst.USER_INFO) };
    this.userInfo = JSON.parse(userInfo.result);
  }

  getAuditPlanData(params: PaginationParamsDTO): void {
    this.isLoading = true;

    const { page, take, sorting, orderBy, ...filterObject } = params;
    this.filterObject = filterObject;
    if (this.filterObject['year']) {
      this.yearSelected = this.filterObject['year'];
    } else {
      this.yearSelected = '';
    }
    
    this.auditPlanService
      .getAuditPlanData(params)
      .pipe(
        tap({
          next: (val: PaginationDTO<AuditPlanDTO, AuditPlanDashboardDTO>) => {
            this.store.dispatch(onLoadAuditPlanList(val));

            this.isLoading = false;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;
            
            if (errorResponse) {
              if (errorResponse.statusCode === 404) {
                this.store.dispatch(onLoadAuditPlanList(initialStateAuditPlan));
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

  createForm(): void {
    this.createAuditPlanForm();
    this.createPaginationForm();
  }

  createAuditPlanForm(): void {
    this.auditPlanForm = this.formBuilder.group({
      auditNum: new FormControl<string>('', [Validators.required]),
      year: new FormControl<number>(this.currentYear.getFullYear(), [Validators.required]),
      subject: new FormControl<string>('', [Validators.required]),
      objective: new FormControl<string>(''),
      period: new FormControl<keyof typeof AuditPlanPeriodEnum | null>(null, [Validators.required]),
      category: new FormControl<keyof typeof AuditPlanCategoryEnum | null>(null, [Validators.required]),
      status: new FormControl<keyof typeof AuditPlanStatusEnum | null>(null, [Validators.required]),
    });
  }

  createPaginationForm(): void {
    this.paginationForm = this.formBuilder.group({
      page: new FormControl<number>(1),
      take: new FormControl<number>(10),
      sorting: new FormControl<string>('createdAt'),
      orderBy: new FormControl<string>('desc')
    });
  }

  updatePagination(params: PaginationParamsDTO): void {
    this.paginationForm.patchValue({
      page: params.page,
      take: params.take
    })
  }

  showPlanModal(action: ActionTypeKey, data?: AuditPlanDTO): void {
    this.auditPlanForm.reset();
    this.createAuditPlanForm();
    this.isPlanModalActive = true;
    this.actionType = action;
    if (this.actionType === 'Edit' && data) {
      this.auditPlanEditData = data;
      this.auditPlanForm.patchValue({
        ...data
      });

      // For update data
      this.uniqueId = data?.uniqueId ? data?.uniqueId : '';
    }
  }

  closePlanModal(): void {
    this.isPlanModalActive = false;
    this.actionType = undefined;
  }

  createAuditSummary(data: AuditPlanDTO): void {
    this.store.dispatch(onSelectedAuditPlan(data));
    this.router.navigate(['audit-summary/create'])
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  onSubmitData(): void {
    this.isPlanModalActive = false;
    this.isLoading = true;

    if (this.actionType === 'Create') {
      const object: AuditPlanRequestBody = {
        ...this.auditPlanForm.value,
        createdBy: this.userInfo.personalNumber
      };
      this.auditPlanService
        .storeAuditPlanData(object)
        .pipe(
          tap({
            next: (_) => {
              this.messageUtil.swalMessage('Successfully created', 'success');

              this.getAuditPlanData(this.paginationForm.value);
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
      const object: AuditPlanRequestBody = {
        ...this.auditPlanForm.value
      };

      this.auditPlanService
        .updateAuditPlanData(this.uniqueId, object)
        .pipe(
          tap({
            next: (_) => {
              this.messageUtil.swalMessage('Successfully updated', 'success');

              this.getAuditPlanData(this.paginationForm.value);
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

    this.closePlanModal();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteAuditPlan(id: string): void {
    this.isLoading = true;

    this.auditPlanService
      .destroyAuditPlanData(id)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Successfully deleted', 'success');

            this.paginationForm.patchValue({
              page: 1
            });
            this.getAuditPlanData(this.paginationForm.value);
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
}
