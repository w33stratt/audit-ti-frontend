import { Component, OnDestroy, OnInit } from '@angular/core';
import { 
  faPencil,
  faTrash,
  faXmark,
  faAngleRight,
  faEye,
  faFileCircleQuestion,
  faPlus,
  faFileCircleCheck,
  faArrowDown,
  faArrowUp,
  faMinus,
  faCircleCheck,
  faInfoCircle,
  faFloppyDisk,
  faBell
} from '@fortawesome/free-solid-svg-icons';
import { ActionTypeEnum } from 'src/app/core/enums/action-type.enum';
import { TemporaryFindingService } from '../../../services/temporary-finding.service';
import { BehaviorSubject, debounceTime, Subject, takeUntil, tap } from 'rxjs';
import { TemporaryFindingDTO } from '../../../dtos/temporary-finding.dto';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { TemporaryFindingRequestBodyDTO } from '../../../dtos/temporary-finding-request-body.dto';
import { TemporaryFindingAuditeeDTO } from '../../../dtos/temporary-finding-auditee.dto';
import { TemporaryFindingProgramDTO } from '../../../dtos/temporary-finding-program.dto';
import { DropdownDTO } from 'src/app/core/dtos/dropdown.dto';
import { Router } from '@angular/router';
import { AppStateDTO } from 'src/app/core/dtos/app-state.dto';
import { Store } from '@ngrx/store';
import { TemporaryFindingListFeatureState, initialStateTemporaryFinding } from 'src/app/shared/store/features/temporary-finding-list.feature';
import { MetaDTO, PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { PaginationParamsDTO } from 'src/app/core/dtos/pagination-params.dto';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { onLoadTemporaryFindingList, onSelectedTemporaryFinding } from 'src/app/shared/store/actions/temporary-finding-list.action';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { TemporaryFindingDashboardDTO } from '../../../dtos/temporary-finding-dashboard.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { UsersService } from 'src/app/pages/master-data/users/services/users.service';
import { TemporaryFindingProgramService } from '../../../services/temporary-finding-program.service';
import { ProgramSubclassificationService } from 'src/app/pages/master-data/program-subclassification/services/program-subclassification.service';
import { ProgramClassificationService } from 'src/app/pages/master-data/program-classification/services/program-classification.service';
import { ApprovalRequestBodyDTO } from 'src/app/core/dtos/approval-request-body.dto';
import { NotificationService } from 'src/app/core/services/notification.service';
import { PersonalDTO } from 'src/app/pages/audit-program/dtos/summary-number.dto';
import { ResponseMaster } from 'src/app/core/services/http.service';

type ActionTypeKey = keyof typeof ActionTypeEnum;

@Component({
  selector: 'app-temporary-finding-tab',
  templateUrl: './temporary-finding-tab.component.html',
  styleUrls: ['./temporary-finding-tab.component.css']
})
export class TemporaryFindingTabComponent implements OnInit, OnDestroy {

  faPencil = faPencil;
  faTrash = faTrash;
  faXmark = faXmark;
  faAngleRight = faAngleRight;
  faEye = faEye;
  faPlus = faPlus;
  faMinus = faMinus;
  faFileCircleQuestion = faFileCircleQuestion;
  faFileCircleCheck = faFileCircleCheck;
  faArrowDown = faArrowDown;
  faArrowUp = faArrowUp;
  faCircleCheck = faCircleCheck;
  faInfoCircle = faInfoCircle;
  faFloppyDisk = faFloppyDisk;
  faBell = faBell;

  private readonly unsubscribe$: Subject<void> = new Subject();
  readonly currentYear: Date = new Date();

  isLoading: boolean = false;
  programList: Array<TemporaryFindingProgramDTO> = [];
  classList: Array<DropdownDTO> = [];
  subclassList: Array<DropdownDTO> = [];
  subclassListByClass: Array<DropdownDTO> = [];
  auditeeList: Array<TemporaryFindingAuditeeDTO> = [];

  auditeeForm!: FormArray<FormGroup>;
  temporaryFindingForm: FormGroup = <FormGroup>{};
  paginationForm: FormGroup = <FormGroup>{};
  isTemporaryFindingModalActive: boolean = false;
  actionType: ActionTypeKey | undefined;
  messageUtil: MessageUtil = new MessageUtil;
  temporaryFindingData: Array<TemporaryFindingDTO> = [];
  temporaryFindingRelease: TemporaryFindingDTO = <TemporaryFindingDTO>{};
  temporaryFindingUniqueId: string = '';
  meta: MetaDTO = <MetaDTO>{};
  rowsPerPage: number = 10;
  role: string = '';
  userInfo: SoeDTO = <SoeDTO>{};
  myProjectStatus: FormControl = new FormControl(false);
  fieldNameActive: string = '';
  filterObject: { [key: string]: string | number } = {};
  status: 'UNDER_REVIEW' | 'NEED_APPROVED' | undefined;
  reasonOfReject: FormControl = new FormControl<string>('', [Validators.required]);
  isReasonOfRejectModalActive: boolean = false;
  selectedYear: FormControl = new FormControl<number | null>(null);
  searchQuery$: BehaviorSubject<string> = new BehaviorSubject<string>('');
  query: FormControl = new FormControl<string>('');
  isLoadingSelect: boolean = false;
  isLoadingSearchSubject: boolean = false;
  years: Array<number> = [];
  targetNotification: Array<string> = [];

  filterList: Array<{ key: string; value: string }> = [
    {
      key: 'subject',
      value: 'Subject'
    },
    {
      key: 'testTitle',
      value: 'Judul Pengujian'
    },
    {
      key: 'title',
      value: 'Judul Temuan'
    },
    {
      key: 'approvalStatus',
      value: 'Approval Status'
    },
    {
      key: 'classification name',
      value: 'Classification'
    },
    {
      key: 'sub classification name',
      value: 'Sub Classification'
    },
    {
      key: 'value',
      value: 'Value'
    },
    {
      key: 'auditeeName',
      value: 'Auditee'
    },
    // {
    //   key: 'status',
    //   value: 'Status'
    // },
  ];

  constructor(
    private readonly router: Router,
    private readonly localStorageService: LocalStorageService,
    private readonly temporaryFindingService: TemporaryFindingService,
    private readonly formBuilder: FormBuilder,
    private readonly store: Store<AppStateDTO>,
    private readonly usersService: UsersService,
    private readonly temporaryFindingProgramService: TemporaryFindingProgramService,
    private readonly programSubclassificationService: ProgramSubclassificationService,
    private readonly programClassificationService: ProgramClassificationService,
    private readonly notificationService: NotificationService,
  ) {
    this.searchQuery$
      .pipe(debounceTime(500)) // Adjust the debounce time as needed (500 milliseconds in this example)
      .subscribe((searchTerm: string) => {
        // Perform your search operation here
        if (searchTerm) {
          this.getTemporaryFindingProgramData({ 
            myProject: this.userInfo.personalNumber,
            year: this.selectedYear.value,
            subject: searchTerm
          });
        }
      });
  }

  ngOnInit(): void {
    this.createForm();
    this.initData();

    const startYear = 2017; // Change this if you want a different start year
    for (let year = startYear; year <= this.currentYear.getFullYear(); year++) {
      this.years.push(year);
    }
    this.years.sort((a, b) => b - a);
    
    this.selectedYear.valueChanges.subscribe((val) => {
      if (val && this.query.value) {
        this.getTemporaryFindingProgramData({ 
          myProject: this.userInfo.personalNumber,
          year: val,
          subject: this.query.value
        });
      }
    });
    this.paginationForm.valueChanges.subscribe((val: PaginationParamsDTO) => {
      this.getTemporaryFindingData({
        ...val,
        ...this.filterObject
      });
    });
    this.temporaryFindingForm.controls['programId'].valueChanges.subscribe((val: number) => {
      if (val) {
        const teams = this.programList.find((item: TemporaryFindingProgramDTO) => item.id === val)?.summaries.teams as Array<PersonalDTO>;

        this.targetNotification = teams.map((item: PersonalDTO) => item.personalNumber).filter((personalNumber: string) => personalNumber !== this.userInfo.personalNumber);
      }
    })
    this.temporaryFindingForm.controls['findingClassId'].valueChanges.subscribe((val: number) => {
      if (val) {
        this.temporaryFindingForm.patchValue({
          subFindingClassId: null
        });
        this.subclassListByClass = this.subclassList.filter((item: DropdownDTO) => item.findingClassId === val);
      }
    });
    this.myProjectStatus.valueChanges.subscribe((val) => {
      if (val) {
        this.getTemporaryFindingData({
          ...this.paginationForm.value,
          ...this.filterObject,
          page: 1,
          take: 10,
          project: this.userInfo.personalNumber
        });
      } else {
        delete this.filterObject['project'];
        this.getTemporaryFindingData({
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
    this.getTemporaryFindingData(this.paginationForm.value);
    
    this.getUsersData();
    this.getProgramClassificationData();
    this.getProgramSubclassificationData();

    this.store
      .select('temporary')
      .pipe(
        tap((val: TemporaryFindingListFeatureState) => {
          this.temporaryFindingData = val.temporaryFindingListPaginated.data.item;
          this.meta = val.temporaryFindingListPaginated.meta;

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
    this.temporaryFindingForm = this.formBuilder.group({
      programId: new FormControl<number | null>(null, [Validators.required]),
      title: new FormControl<string>('', [Validators.required]),
      condition: new FormControl<string>('', [Validators.required, Validators.minLength(50)]),
      impact: new FormControl<string>('', [Validators.required, Validators.minLength(50)]),
      criteria: new FormControl<string>('', [Validators.required]),
      rootCause: new FormControl<string>(''),
      findingClassId: new FormControl<number | null>(null, [Validators.required]),
      subFindingClassId: new FormControl<number | null>(null, [Validators.required]),
      value: new FormControl<number | null>(null),
      currency: new FormControl<string>('')
    });
    this.paginationForm = this.formBuilder.group({
      page: new FormControl<number>(1),
      take: new FormControl<number>(10),
      sorting: new FormControl<string>('createdAt'),
      orderBy: new FormControl<string>('desc'),
    });
    this.auditeeForm = this.formBuilder.array<FormGroup>([], Validators.required);

    const form = this.formBuilder.group({ 
      auditeeId: new FormControl<number | null>(null, [Validators.required]),
      proposeRecommendation: new FormControl<string>('', [Validators.required])
    });
    this.auditeeForm.push(form);
  }

  getTemporaryFindingData(params: PaginationParamsDTO): void {
    this.isLoading = true;

    const { page, take, sorting, orderBy, ...filterObject } = params;
    this.filterObject = filterObject;

    this.temporaryFindingService
      .getTemporaryFindingData(params)
      .pipe(
        tap({
          next: (val: PaginationDTO<TemporaryFindingDTO, TemporaryFindingDashboardDTO>) => {
            this.store.dispatch(onLoadTemporaryFindingList(val));

            this.isLoading = false;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;

            if (errorResponse) {
              if (errorResponse.statusCode === 404) {
                this.store.dispatch(onLoadTemporaryFindingList(initialStateTemporaryFinding));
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

  getUsersData(): void {
    this.usersService
      .getUsersData()
      .pipe(
        tap({
          next: (val: ObjectResultDTO<TemporaryFindingAuditeeDTO>) => {
            this.auditeeList = val.data.item;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;

            if (errorResponse) {
              if (errorResponse.statusCode !== 404) {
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

  getTemporaryFindingProgramData(params?: object): void {
    this.isLoadingSelect = true;

    this.temporaryFindingProgramService
      .getTemporaryFindingProgramData(params)
      .pipe(
        tap({
          next: (val: ObjectResultDTO<TemporaryFindingProgramDTO>) => {
            this.programList = val.data.item;

            this.isLoadingSelect = false;
            this.isLoadingSearchSubject = false;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;

            if (errorResponse) {
              if (errorResponse.statusCode !== 404) {
                if (errorResponse.status === 500) {
                  this.messageUtil.swalMessage('Server Error', 'error');
                } else {
                  this.messageUtil.swalMessage(errorResponse.message, 'error');
                }
              } else {
                this.programList = [];
              }
            } else {
              this.messageUtil.swalMessage('Server Error', 'error');
            }

            this.isLoadingSelect = false;
            this.isLoadingSearchSubject = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  getProgramClassificationData(): void {
    this.programClassificationService
      .getProgramClassificationData()
      .pipe(
        tap({
          next: (val: ObjectResultDTO<DropdownDTO>) => {
            this.classList = val.data.item;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;

            if (errorResponse) {
              if (errorResponse.statusCode !== 404) {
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

  getProgramSubclassificationData(): void {
    this.programSubclassificationService
      .getProgramSubclassificationData()
      .pipe(
        tap({
          next: (val: ObjectResultDTO<DropdownDTO>) => {
            this.subclassList = val.data.item;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;

            if (errorResponse) {
              if (errorResponse.statusCode !== 404) {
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
    this.isTemporaryFindingModalActive = false;
    this.isLoading = true;
    
    const object: TemporaryFindingRequestBodyDTO = {
      ...this.temporaryFindingForm.value,
      auditeeId: this.auditeeForm.value.map((item: { auditeeId: number, proposeRecommendation: string}) => item.auditeeId),
      proposeRecommendation: this.auditeeForm.value.map((item: { auditeeId: number, proposeRecommendation: string}) => item.proposeRecommendation)
    };
    if (this.actionType === 'Create') {
      this.temporaryFindingService
        .storeTemporaryFindingData({
          ...object,
          createdBy: this.userInfo.personalNumber
        })
        .pipe(
          tap({
            next: async (val: ResponseMaster<'data', Array<TemporaryFindingDTO>>) => {
              const personTargetNotification: Array<string> = this.targetNotification;

              for (let i: number = 0; i < val.data.length; i++) {
                const objectAuditee = this.auditeeList.find((item: TemporaryFindingAuditeeDTO) => item.id === val.data[i].auditeeId);
                await this.notificationService.postNotifications({
                  message: this.userInfo.personalName + ' (' + this.role + ') has created Temporary Finding for dinas ' + objectAuditee?.dinas + ' with title ' + val.data[i].title,
                  data: personTargetNotification,
                  id: val.data[i].uniqueId,
                  userInfo: this.userInfo,
                  role: this.role,
                  path: '/audit-finding/detail-temporary'
                });
              }

              this.messageUtil.swalMessage('Successfully created', 'success');
  
              this.getTemporaryFindingData(this.paginationForm.value);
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
      this.temporaryFindingService
        .updateTemporaryFindingData(this.temporaryFindingUniqueId, object)
        .pipe(
          tap({
            next: (_) => {
              this.messageUtil.swalMessage('Successfully updated', 'success');

              this.getTemporaryFindingData(this.paginationForm.value);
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

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteTemporaryFinding(id: string): void {
    this.isLoading = true;

    this.temporaryFindingService
      .destroyTemporaryFindingData(id)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Successfully deleted', 'success');

            this.paginationForm.patchValue({
              page: 1
            });
            this.getTemporaryFindingData(this.paginationForm.value);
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
    html: 'Are you sure you want to save this data?',
    icon: 'question',
  })
  saveTemporaryFinding(): void {
    this.isTemporaryFindingModalActive = false;
    this.isLoading = true;
    
    const object: TemporaryFindingRequestBodyDTO = {
      ...this.temporaryFindingForm.value,
      auditeeId: this.auditeeForm.value[0].auditeeId,
      proposeRecommendation: this.auditeeForm.value.map((item: { auditeeId: number, proposeRecommendation: string }) => item.proposeRecommendation)
    };
    this.temporaryFindingService
      .updateTemporaryFindingData(this.temporaryFindingUniqueId, object)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Successfully saved', 'success');

            this.getTemporaryFindingData(this.paginationForm.value);
            this.actionType = undefined;
          },
          error: (_) => {
            this.messageUtil.swalMessage('Save failed', 'error');

            this.actionType = undefined;
            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  showTemporaryFindingModal(action: ActionTypeKey, data?: TemporaryFindingDTO): void {
    this.isTemporaryFindingModalActive = true;
    this.actionType = action;
    this.temporaryFindingForm.reset();
    this.temporaryFindingRelease = data as TemporaryFindingDTO;

    if (this.actionType !== 'Create') this.getTemporaryFindingProgramData();

    if ((this.actionType === 'Edit' || this.actionType === 'Detail' || this.actionType === 'View') && data) {
      this.temporaryFindingForm.patchValue({
        ...data
      });

      this.auditeeForm.clear();
      data.proposeRecommendation.map((item: string) => {
        const form = this.formBuilder.group({ 
          auditeeId: new FormControl<number | null>(data.auditeeId, [Validators.required]),
          proposeRecommendation: new FormControl<string>(item, [Validators.required])
        });
        this.auditeeForm.push(form);
      });

      // For update data
      this.temporaryFindingUniqueId = data?.uniqueId ? data?.uniqueId : '';

    } else {
      this.auditeeForm.clear();
      
      const form = this.formBuilder.group({ 
        auditeeId: new FormControl<number | null>(null, [Validators.required]),
        proposeRecommendation: new FormControl<string>('', [Validators.required])
      });
      this.auditeeForm.push(form);
    }
  }

  closeTemporaryFindingModal(): void {
    this.isTemporaryFindingModalActive = false;
    this.actionType = undefined;
    this.programList = [];
    this.selectedYear.reset();
    this.query.reset();
  }

  releaseAuditFinding(): void {
    this.store.dispatch(onSelectedTemporaryFinding({
      ...this.temporaryFindingRelease,
      condition: this.temporaryFindingForm.value.condition,
      impact: this.temporaryFindingForm.value.impact,
      rootCause: this.temporaryFindingForm.value.rootCause,
    }));
    this.router.navigate(['audit-finding/create'])
  }

  auditeeBtnAction(index: number): void {
    if (this.auditeeForm.length < 5) {
      if (index === 0) {
        const form = this.formBuilder.group({ 
          auditeeId: new FormControl<number | null>(null, [Validators.required]),
          proposeRecommendation: new FormControl<string>('', [Validators.required])
        });
        this.auditeeForm.push(form);
      } else {
        this.auditeeForm.removeAt(index);
      }
    } else {
      if (index !== 0) {
        this.auditeeForm.removeAt(index);
      }
    }
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to approve this data?',
    icon: 'question',
  })
  approveTemporaryFiding(): void {
    this.isTemporaryFindingModalActive = false;
    this.isLoading = true;

    const object: ApprovalRequestBodyDTO = {
      roleUser: this.role,
      approvalStatus: 'Approved'
    };

    this.temporaryFindingService
      .updateApprovalTemporaryFinding(this.temporaryFindingUniqueId, object)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Approve data successfully', 'success');

            this.getTemporaryFindingData(this.paginationForm.value);
            this.actionType = undefined;
          },
          error: (_) => {
            this.messageUtil.swalMessage('Approve data failed', 'error');

            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to reject this data?',
    icon: 'question',
  })
  rejectTemporaryFiding(): void {
    this.isTemporaryFindingModalActive = false;
    this.isLoading = true;

    const object: ApprovalRequestBodyDTO = {
      roleUser: this.role,
      approvalStatus: 'Rejected',
      // reason: this.reasonOfReject.value
    };

    this.temporaryFindingService
      .updateApprovalTemporaryFinding(this.temporaryFindingUniqueId, object)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Reject data successfully', 'success');

            this.getTemporaryFindingData(this.paginationForm.value);
            this.actionType = undefined;
          },
          error: (_) => {
            this.messageUtil.swalMessage('Reject data failed', 'error');

            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  onBtnFilter(status?: 'UNDER_REVIEW' | 'NEED_APPROVED'): void {
    this.status = status;
    if (status) {
      this.getTemporaryFindingData({
        ...this.paginationForm.value,
        page: 1,
        status: status
      });
    } else {
      this.getTemporaryFindingData({
        ...this.paginationForm.value,
        page: 1
      });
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
    html: 'Are you sure you want to save this data?',
    icon: 'question',
  })
  onSaveData(): void {
    this.isTemporaryFindingModalActive = false;
    this.isLoading = true;
    
    const object: TemporaryFindingRequestBodyDTO = {
      ...this.temporaryFindingForm.value,
      auditeeId: this.auditeeForm.value.map((item: { auditeeId: number, proposeRecommendation: string}) => item.auditeeId),
      proposeRecommendation: this.auditeeForm.value.map((item: { auditeeId: number, proposeRecommendation: string}) => item.proposeRecommendation)
    };

    this.temporaryFindingService
        .saveStoreTemporaryFindingData({
          ...object,
          createdBy: this.userInfo.personalNumber
        })
        .pipe(
          tap({
            next: (_) => {
              this.messageUtil.swalMessage('Successfully saved', 'success');
  
              this.getTemporaryFindingData(this.paginationForm.value);
              this.actionType = undefined;
            },
            error: (_) => {
              this.messageUtil.swalMessage('Save failed', 'error');
  
              this.actionType = undefined;
              this.isLoading = false;
            }
          }),
          takeUntil(this.unsubscribe$)
        )
        .subscribe();
  }

  onChangeQuery(event: any) {
    this.isLoadingSearchSubject = true;

    this.query.patchValue(event.target.value);
    this.searchQuery$.next(event.target.value);
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to send email notification for this data?',
    icon: 'question',
  })
  sendEmailNotification(id: string): void {
    this.temporaryFindingService
      .sendEmailNotificationTemporaryFinding(id)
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
