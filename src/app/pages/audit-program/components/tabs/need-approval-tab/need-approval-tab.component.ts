import { Component, OnDestroy, OnInit } from '@angular/core';
import { 
  faPencil,
  faTrash,
  faEye,
  faFileCircleQuestion,
  faArrowDown,
  faArrowUp
} from '@fortawesome/free-solid-svg-icons';
import { AuditProgramService } from '../../../services/audit-program.service';
import { Subject, from, lastValueFrom, of, takeUntil, tap } from 'rxjs';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { AuditProgramListFeatureState, initialStateAuditProgram } from 'src/app/shared/store/features/audit-program-list.feature';
import { AuditProgramDTO } from '../../../dtos/audit-program.dto';
import { AppStateDTO } from 'src/app/core/dtos/app-state.dto';
import { Store } from '@ngrx/store';
import { PaginationParamsDTO } from 'src/app/core/dtos/pagination-params.dto';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MetaDTO, PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { AuditProgramDashboardDTO } from '../../../dtos/audit-program-dashboard.dto';
import { onLoadNeedApprovalList } from 'src/app/shared/store/actions/audit-program-list.action';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { ApprovalRequestBodyDTO } from 'src/app/core/dtos/approval-request-body.dto';

@Component({
  selector: 'app-need-approval-tab',
  templateUrl: './need-approval-tab.component.html',
  styleUrls: ['./need-approval-tab.component.css']
})
export class NeedApprovalTabComponent implements OnInit, OnDestroy {

  faPencil = faPencil;
  faTrash = faTrash;
  faEye = faEye;
  faFileCircleQuestion = faFileCircleQuestion;
  faArrowDown = faArrowDown;
  faArrowUp = faArrowUp;

  private readonly unsubscribe$: Subject<void> = new Subject();

  isLoading: boolean = false;
  isSelectAllActive: boolean = false;
  messageUtil: MessageUtil = new MessageUtil;
  needApprovalData: Array<AuditProgramDTO> = [];
  paginationForm: FormGroup = <FormGroup>{};
  meta: MetaDTO = <MetaDTO>{};
  rowsPerPage: number = 10;
  myProjectStatus: FormControl = new FormControl(false);
  userInfo: SoeDTO = <SoeDTO>{};
  role: string = '';
  fieldNameActive: string = '';
  filterObject: { [key: string]: string | number } = {};
  auditProgramSelectedArray: Array<AuditProgramDTO> = [];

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
      this.getNeedApprovalData({
        ...val,
        ...this.filterObject
      });
    });

    this.myProjectStatus.valueChanges.subscribe((val) => {
      if (val) {
        this.getNeedApprovalData({
          ...this.paginationForm.value,
          ...this.filterObject,
          page: 1,
          take: 10,
          project: this.userInfo.personalNumber
        });
      } else {
        delete this.filterObject['project'];
        this.getNeedApprovalData({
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

    this.getNeedApprovalData({
      ...this.paginationForm.value,
      role: this.role,
    });

    this.store
      .select('program')
      .pipe(
        tap((val: AuditProgramListFeatureState) => {
          this.needApprovalData = val.needApprovalListPaginated.data.item;
          this.meta = val.needApprovalListPaginated.meta;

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

  getNeedApprovalData(params: PaginationParamsDTO): void {
    this.isLoading = true;

    const { page, take, sorting, orderBy, ...filterObject } = params;
    this.filterObject = filterObject;

    this.auditProgramService
      .getAuditProgramData({
        ...params,
        status: 'NEED_APPROVED'
      })
      .pipe(
        tap({
          next: (val: PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>) => {
            this.store.dispatch(onLoadNeedApprovalList(val));
              
            this.isLoading = false;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;
            
            if (errorResponse) {
              if (errorResponse.statusCode === 404) {
                this.store.dispatch(onLoadNeedApprovalList(initialStateAuditProgram));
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

  // @Confirmable({
  //   title: 'Confirmation',
  //   html: 'Are you sure you want to delete this data?',
  //   icon: 'question',
  // })
  // deleteAuditProgram(id: string): void {
  //   this.isLoading = true;

  //   this.auditProgramService
  //     .destroyAuditProgramData(id)
  //     .pipe(
  //       tap({
  //         next: (_) => {
  //           this.messageUtil.swalMessage('Successfully deleted', 'success');

  //           this.paginationForm.patchValue({
  //             page: 1
  //           });
  //           this.getNeedApprovalData(this.paginationForm.value);
  //         },
  //         error: (_) => {
  //           this.messageUtil.swalMessage('Delete failed', 'error');

  //           this.isLoading = false;
  //         }
  //       }),
  //       takeUntil(this.unsubscribe$)
  //     )
  //     .subscribe();
  // }

  onSorting(field: string, orderBy: 'asc' | 'desc'): void {
    this.fieldNameActive = field + '-' + orderBy;
    this.paginationForm.patchValue({
      orderBy: orderBy,
      sorting: field
    });
  }

  toggleSelectAll(): void {
    this.isSelectAllActive = !this.isSelectAllActive;
    this.auditProgramSelectedArray = [];
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to approve selected data?',
    icon: 'question',
  })
  async approveAll(): Promise<void> {
    this.isLoading = true;

    for (let i = 0; i < this.auditProgramSelectedArray.length; i++) {
      const object: ApprovalRequestBodyDTO = {
        roleUser: this.role,
        approvalStatus: 'Approved'
      };

      await lastValueFrom(this.auditProgramService.updateApprovalAuditProgram(this.auditProgramSelectedArray[i].uniqueId, object));
    }

    this.messageUtil.swalMessage('Approve data successfully', 'success');
    
    this.getNeedApprovalData({
      ...this.paginationForm.value,
      role: this.role,
    });
  }

  onSelectProject(data: AuditProgramDTO): void {
    const checkObject = this.auditProgramSelectedArray.filter((item: AuditProgramDTO) => item.uniqueId === data.uniqueId);
    if (checkObject.length) {
      this.auditProgramSelectedArray = this.auditProgramSelectedArray.filter((item: AuditProgramDTO) => item.uniqueId !== data.uniqueId);
    } else {
      this.auditProgramSelectedArray.push(data);
    }
  }
}
