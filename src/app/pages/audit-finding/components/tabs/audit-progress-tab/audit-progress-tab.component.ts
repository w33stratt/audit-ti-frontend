import { Component, OnInit } from '@angular/core';
import { 
  faPencil,
  faTrash,
  faEye,
  faFileCircleQuestion,
  faArrowDown
} from '@fortawesome/free-solid-svg-icons';
import { Subject, takeUntil, tap } from 'rxjs';
import { AppStateDTO } from 'src/app/core/dtos/app-state.dto';
import { Store } from '@ngrx/store';
import { AuditProgressDTO } from '../../../dtos/audit-progress.dto';
import { 
  AuditFindingListFeatureState, 
  initialStateAuditProgress 
} from 'src/app/shared/store/features/audit-finding-list.feature';
import { PaginationParamsDTO } from 'src/app/core/dtos/pagination-params.dto';
import { MetaDTO } from 'src/app/core/dtos/pagination.dto';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { AuditProgressService } from '../../../services/audit-progress.service';
import { PaginationNonDashoardDTO } from 'src/app/core/dtos/pagination-non-dashboard.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';
import { onLoadProgressList } from 'src/app/shared/store/actions/audit-finding-list.action';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { ProgressMediaService } from 'src/app/pages/master-data/progress-media/services/progress-media.service';

@Component({
  selector: 'app-audit-progress-tab',
  templateUrl: './audit-progress-tab.component.html',
  styleUrls: ['./audit-progress-tab.component.css']
})
export class AuditProgressTabComponent implements OnInit {

  faPencil = faPencil;
  faTrash = faTrash;
  faEye = faEye;
  faFileCircleQuestion = faFileCircleQuestion;
  faArrowDown = faArrowDown;
  faArrowUp = faFileCircleQuestion;

  private readonly unsubscribe$: Subject<void> = new Subject();

  isLoading: boolean = false;
  messageUtil: MessageUtil = new MessageUtil;
  auditProgressData: Array<AuditProgressDTO> = [];
  paginationForm: FormGroup = <FormGroup>{};
  meta: MetaDTO = <MetaDTO>{};
  rowsPerPage: number = 10;
  role: string = '';
  userInfo: SoeDTO = <SoeDTO>{};
  myProjectStatus: FormControl = new FormControl(false);
  filterObject: { [key: string]: string | number } = {};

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
      key: 'dinas',
      value: 'Dinas'
    },
    {
      key: 'recommendation',
      value: 'Recommendation'
    },
    {
      key: 'progress',
      value: 'Progress'
    },
    {
      key: 'name',
      value: 'Name'
    },
    {
      key: 'position',
      value: 'Position'
    },
    {
      key: 'status',
      value: 'Status'
    },
    {
      key: 'media',
      value: 'Media'
    },
  ];

  constructor(
    private readonly store: Store<AppStateDTO>,
    private readonly formBuilder: FormBuilder,
    private readonly localStorageService: LocalStorageService,
    private readonly auditProgressService: AuditProgressService,
    private readonly progressMediaService: ProgressMediaService,
  ) { }

  ngOnInit(): void {
    this.getRoleFromLocalStorage();
    this.getUserDataFromLocalStorage();
    this.createForm();
    this.initData();

    this.paginationForm.valueChanges.subscribe((val: PaginationParamsDTO) => {
      this.getAuditProgressData({
        ...val,
        ...this.filterObject
      });
    });
    this.myProjectStatus.valueChanges.subscribe((val) => {
      if (val) {
        this.getAuditProgressData({
          ...this.paginationForm.value,
          ...this.filterObject,
          page: 1,
          take: 10,
          project: this.userInfo.personalNumber
        });
      } else {
        delete this.filterObject['project'];
        this.getAuditProgressData({
          ...this.paginationForm.value,
          ...this.filterObject,
          page: 1,
          take: 10
        });
      }
    });
  }

  initData(): void {
    if (this.role === 'AUDITEE') this.myProjectStatus.patchValue(true);

    if (this.myProjectStatus.value) {
      this.getAuditProgressData({
        ...this.paginationForm.value,
        project: this.userInfo.personalNumber
      });
    } else {
      this.getAuditProgressData(this.paginationForm.value);
    }

    this.store
      .select('finding')
      .pipe(
        tap((val: AuditFindingListFeatureState) => {
          this.auditProgressData = val.auditProgressListPaginated.data.item;
          this.meta = val.auditProgressListPaginated.meta;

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

  getAuditProgressData(params: PaginationParamsDTO): void {
    this.isLoading = true;

    const { page, take, sorting, orderBy, ...filterObject } = params;
    this.filterObject = filterObject;
    
    this.auditProgressService
      .getAuditProgressData(params)
      .pipe(
        tap({
          next: (val: PaginationNonDashoardDTO<AuditProgressDTO>) => {
            this.store.dispatch(onLoadProgressList(val));

            this.isLoading = false;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;

            if (errorResponse) {
              if (errorResponse.statusCode === 404) {
                this.store.dispatch(onLoadProgressList(initialStateAuditProgress));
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
}
