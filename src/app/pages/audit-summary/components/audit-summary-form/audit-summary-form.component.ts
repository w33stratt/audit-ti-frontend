import { DatePipe, Location } from '@angular/common';
import { Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { 
  faChevronDown,
  faChevronLeft,
  faChevronRight,
  faPlus,
  faPencil,
  faFile,
  faTrash,
  faXmark,
  faAngleRight,
  faEye,
  faFileCircleQuestion
} from '@fortawesome/free-solid-svg-icons';
import { ActionTypeEnum } from 'src/app/core/enums/action-type.enum';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Subject, forkJoin, of, takeUntil, tap } from 'rxjs';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { DropdownDTO } from 'src/app/core/dtos/dropdown.dto';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { InputSearchComponent } from 'src/app/shared/components/input/input-search/input-search.component';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { AuditSummaryRequestBodyDTO } from '../../dtos/audit-summary-request-body.dto';
import { TeamsRequestBodyDTO } from '../../dtos/teams-request-body.dto';
import { ActivatedRoute, Router } from '@angular/router';
import { UploadFileService } from 'src/app/core/services/upload-file.service';
import { environment } from 'src/environments/environment.development';
import { Store } from '@ngrx/store';
import { ObjectDetailDTO } from 'src/app/core/dtos/object-detail.dto';
import { AuditSummaryDetailDTO } from '../../dtos/audit-summary-detail.dto';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { TeamsDetailDTO } from '../../dtos/teams-detail.dto';
import { AuditPlanDTO } from 'src/app/pages/audit-plan/dtos/audit-plan.dto';
import { AppStateDTO } from 'src/app/core/dtos/app-state.dto';
import { AuditPlanListFeatureState } from 'src/app/shared/store/features/audit-plan-list.feature';
import { onRemoveSelectedAuditPlan } from 'src/app/shared/store/actions/audit-plan-list.action';
import { AuditSummaryService } from '../../services/audit-summary.service';
import { AuditNumberService } from '../../services/audit-number.service';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';
import { TemporaryFindingAuditeeDTO } from 'src/app/pages/audit-finding/dtos/temporary-finding-auditee.dto';
import { ItemSelectedDTO } from 'src/app/shared/components/input/input-multiple-select/dtos/item-selected.dto';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { MemberTypeService } from 'src/app/pages/master-data/member-type/services/member-type.service';
import { SummaryStatusService } from 'src/app/pages/master-data/summary-status/services/summary-status.service';
import { SummaryCategoryService } from 'src/app/pages/master-data/summary-category/services/summary-category.service';
import { onLoadPositionList } from 'src/app/shared/store/actions/audit-summary-list.action';
import { NotificationService } from 'src/app/core/services/notification.service';
import { AuditSummaryDTO } from '../../dtos/audit-summary.dto';
import { ResponseMaster } from 'src/app/core/services/http.service';

type ActionTypeKey = keyof typeof ActionTypeEnum;

@Component({
  selector: 'app-audit-summary-form',
  templateUrl: './audit-summary-form.component.html',
  styleUrls: ['./audit-summary-form.component.css']
})
export class AuditSummaryFormComponent implements OnInit, OnDestroy {

  @ViewChild(InputSearchComponent) childInputSearch: InputSearchComponent = new InputSearchComponent;

  @Input() title: string = '';
  @Input() isEnable: boolean = true;

  faChevronDown = faChevronDown;
  faChevronLeft = faChevronLeft;
  faChevronRight = faChevronRight;
  faPlus = faPlus;
  faPencil = faPencil;
  faFile = faFile;
  faTrash = faTrash;
  faXmark = faXmark;
  faAngleRight = faAngleRight;
  faEye = faEye;
  faFileCircleQuestion = faFileCircleQuestion;

  private readonly unsubscribe$: Subject<void> = new Subject();

  auditSummaryForm: FormGroup = <FormGroup>{};
  teamsForm: FormGroup = <FormGroup>{};
  teamsName = new FormControl<string | undefined>('', [Validators.required]);
  isMemberModalActive: boolean = false;
  actionType: ActionTypeKey | undefined;
  pageName: ActionTypeKey | undefined;
  auditType = new FormControl<string | undefined>('', [Validators.required]);
  selectedMember: SoeDTO = <SoeDTO>{};
  isLoading: boolean = false;
  isLoadingSelect: boolean = false;

  fileUrl: string = '';
  selectedFile: File | undefined;
  mediaUrl = environment.mediaUrl;

  auditNumberList: Array<AuditPlanDTO> = [];
  summaryCategoryList: Array<DropdownDTO> = [];
  summaryStatusList: Array<DropdownDTO> = [];
  summaryPositionList: Array<DropdownDTO> = [];
  dinasList: Array<TemporaryFindingAuditeeDTO> = [];
  dinasListForMultipleSelect: Array<ItemSelectedDTO> = [];
  selectedItems: Array<ItemSelectedDTO> = [];
  soeList: Array<SoeDTO> = [];
  teamsList: Array<TeamsDetailDTO> = [];
  auditSummaryDetailData: AuditSummaryDetailDTO = <AuditSummaryDetailDTO>{};
  auditSummaryUniqueId: string = '';
  messageUtil: MessageUtil = new MessageUtil;
  idxSelectedTeams: number | undefined;
  planId: number | undefined;
  isFromAuditPlan: boolean = false;
  isAllPositionAssigned: boolean = false;

  role: string = '';
  userInfo: SoeDTO = <SoeDTO>{};

  constructor(
    private readonly location: Location,
    private readonly router: Router,
    private readonly route: ActivatedRoute,
    private readonly formBuilder: FormBuilder,
    private readonly auditSummaryService: AuditSummaryService,
    private readonly auditNumberService: AuditNumberService,
    private readonly store: Store<AppStateDTO>,
    private readonly uploadFileService: UploadFileService,
    private readonly localStorageService: LocalStorageService,
    private readonly memberTypeService: MemberTypeService,
    private readonly summaryStatusService: SummaryStatusService,
    private readonly summaryCategoryService: SummaryCategoryService,
    private readonly notificationService: NotificationService,
    private readonly datePipe: DatePipe,
  ) {
    const auditSummaryUniqueId = this.route.snapshot.paramMap.get('uniqueId') as string;
    const pageName = this.route.snapshot.data['breadcrumb'].label.split(' ')[0];

    this.auditSummaryUniqueId = auditSummaryUniqueId;
    this.pageName = pageName;
  }

  ngOnInit(): void {
    this.createForm();
    this.initData();

    this.auditSummaryForm.controls['planId'].valueChanges.subscribe((val: number) => {
      this.planId = val;
      const object = this.auditNumberList.find((item : AuditPlanDTO) => item.id === this.planId);
      this.auditType.patchValue(object?.category);
      this.auditSummaryForm.patchValue({
        subject: object?.subject,
        objective: object?.objective
      });
    });
    this.teamsForm.controls['personalNumber'].valueChanges.subscribe((val: string) => {
      if (val && this.childInputSearch) {
        if (val.length >= 3 && val.length <= 6) {
          this.getSoeData(val);
          this.childInputSearch.isNopegValid = true;
        } else {
          this.childInputSearch.isNopegValid = false;
        }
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

    forkJoin([
      of(this.getMemberTypeData()),
      of(this.getSummaryCategoryData()),
      of(this.getSummaryStatusData()),
      of(this.getDinasData())
    ]).subscribe();

    if (!this.auditSummaryUniqueId) {
      this.getAuditNumberData({
        myProject: this.userInfo.personalNumber
      });
    }

    // Create audit summary from audit plan
    this.store
      .select('plan')
      .pipe(
        tap((val: AuditPlanListFeatureState) => {
          const selectedAuditPlan: AuditPlanDTO = val.selectedAuditPlan;
          const isDataExist = Object.keys(selectedAuditPlan).length > 0;
          if (isDataExist) {
            this.isFromAuditPlan = true;
            this.auditSummaryForm.patchValue({
              planId: selectedAuditPlan.id
            });
            this.auditType.patchValue(selectedAuditPlan.category);
            this.auditSummaryForm.patchValue({
              subject: selectedAuditPlan.subject,
              objective: selectedAuditPlan.objective
            });
            this.store.dispatch(onRemoveSelectedAuditPlan());
          }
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
    this.auditSummaryForm = this.formBuilder.group({
      planId: new FormControl<number | null>(null, [Validators.required]),
      categoriesId: new FormControl<number | null>(null, [Validators.required]),
      noSuratTugas: new FormControl<string>('', [Validators.required]),
      fileSuratTugas: new FormControl<string>(''),
      subject: new FormControl<string>('', [Validators.required]),
      dinas: new FormControl<Array<string>>([], [Validators.required]),
      objective: new FormControl<string>(''),
      statusesId: new FormControl<number | null>(null, [Validators.required]),
      planStart: new FormControl<string | null>(null, [Validators.required]),
      planEnd: new FormControl<string | null>(null, [Validators.required]),
      actualStart: new FormControl<string | null>(null),
      actualEnd: new FormControl<string | null>(null),
    });
    this.teamsForm = this.formBuilder.group({
      id: new FormControl<number | null>(null),
      summaryId: new FormControl<number | null>(null),
      personalNumber: new FormControl<string>('', [Validators.required]),
      positionId: new FormControl<number | null>(null, [Validators.required]),
    });
  }

  getAuditSummaryById(uniqueId: string): void {
    this.isLoading = true;

    this.auditSummaryService
      .getAuditSummaryDataById(uniqueId)
      .pipe(
        tap({
          next: (val: ObjectDetailDTO<AuditSummaryDetailDTO>) => {
            this.auditSummaryDetailData = val.data.item;

            if (this.isEnable && this.role === 'SUPERVISOR') {
              this.getAuditNumberData({
                myProject: this.userInfo.personalNumber
              });
            } else {
              this.getAuditNumberData({
                foreignKeyId: this.auditSummaryDetailData.planId
              });
            }

            this.selectedItems = this.auditSummaryDetailData.dinas.map((val: string) => {
              const dinasItem = this.dinasList.find((item: TemporaryFindingAuditeeDTO) => item.uniqueId === val) as TemporaryFindingAuditeeDTO;
              return {
                uniqueId: val,
                name: dinasItem.dinas
              };
            });
            this.auditSummaryForm.patchValue({
              ...this.auditSummaryDetailData,
              planStart: this.datePipe.transform(this.auditSummaryDetailData.planStart, 'yyyy-MM-dd'),
              planEnd: this.datePipe.transform(this.auditSummaryDetailData.planEnd, 'yyyy-MM-dd'),
              actualStart: this.datePipe.transform(this.auditSummaryDetailData.actualStart, 'yyyy-MM-dd'),
              actualEnd: this.datePipe.transform(this.auditSummaryDetailData.actualEnd, 'yyyy-MM-dd'),
            });
            this.teamsList = this.auditSummaryDetailData.teams;

            this.checkAllPositionAssigned();
            
            this.isLoading = false;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;
            
            if (errorResponse) {
              if (errorResponse.statusCode === 404) {
                this.messageUtil.swalMessage(errorResponse.message, 'error');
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

  getAuditNumberData(params?: object): void {
    this.isLoadingSelect = true;

    this.auditNumberService
      .getAuditNumberData(params)
      .pipe(
        tap({
          next: (val: ObjectResultDTO<AuditPlanDTO>) => {
            this.auditNumberList = val.data.item;

            if (this.planId) {
              const object = this.auditNumberList.find((item : AuditPlanDTO) => item.id === this.planId);
              this.auditType.patchValue(object?.category);
              this.auditSummaryForm.patchValue({
                subject: object?.subject,
                objective: object?.objective
              });
            }

            this.isLoadingSelect = false;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;
            this.isLoadingSelect = false;
            
            if (errorResponse) {
              if (errorResponse.statusCode === 404) {
                this.auditNumberList = [];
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

  getSummaryCategoryData(): void {
    this.summaryCategoryService
      .getSummaryCategoryData()
      .pipe(
        tap({
          next: (val: ObjectResultDTO<DropdownDTO>) => {
            this.summaryCategoryList = val.data.item;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;
            
            if (errorResponse.statusCode !== 404) {
              if (errorResponse.status === 500) {
                this.messageUtil.swalMessage('Server Error', 'error');
              } else {
                this.messageUtil.swalMessage(errorResponse.message, 'error');
              }
            }
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  getSummaryStatusData(): void {
    this.summaryStatusService
      .getSummaryStatusData()
      .pipe(
        tap({
          next: (val: ObjectResultDTO<DropdownDTO>) => {
            this.summaryStatusList = val.data.item;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;
            
            if (errorResponse.statusCode !== 404) {
              if (errorResponse.status === 500) {
                this.messageUtil.swalMessage('Server Error', 'error');
              } else {
                this.messageUtil.swalMessage(errorResponse.message, 'error');
              }
            }
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  getMemberTypeData(): void {
    this.memberTypeService
      .getMemberTypeData()
      .pipe(
        tap({
          next: (val: ObjectResultDTO<DropdownDTO>) => {
            this.store.dispatch(onLoadPositionList(val));
            this.summaryPositionList = val.data.item;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;
            
            if (errorResponse.statusCode !== 404) {
              if (errorResponse.status === 500) {
                this.messageUtil.swalMessage('Server Error', 'error');
              } else {
                this.messageUtil.swalMessage(errorResponse.message, 'error');
              }
            }
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  getDinasData(): void {
    this.isLoading = true;

    this.auditSummaryService
      .getDinasData()
      .pipe(
        tap({
          next: (val: ObjectResultDTO<TemporaryFindingAuditeeDTO>) => {
            this.dinasList = val.data.item;
            this.dinasListForMultipleSelect = this.dinasList.map((item: TemporaryFindingAuditeeDTO) => {
              return {
                uniqueId: item.uniqueId,
                name: item.dinas
              }
            });

            if (this.auditSummaryUniqueId) {
              this.getAuditSummaryById(this.auditSummaryUniqueId);
            } else {
              this.isLoading = false;
            }
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;
            
            if (errorResponse.statusCode !== 404) {
              if (errorResponse.status === 500) {
                this.messageUtil.swalMessage('Server Error', 'error');
              } else {
                this.messageUtil.swalMessage(errorResponse.message, 'error');
              }
            }
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  getSoeData(personalNumber: string): void {
    this.childInputSearch.isLoading = true;

    this.auditSummaryService
      .getSoeData({
        personalNumber: personalNumber
      })
      .pipe(
        tap({
          next: (val: ObjectResultDTO<SoeDTO>) => {
            this.soeList = [
              ...val.data.item
            ];
            this.childInputSearch.isLoading = false;
          },
          error: (_) => {
            this.messageUtil.swalMessage('Get soe data failed', 'error');

            this.childInputSearch.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  showMemberModal(action: ActionTypeKey, data?: TeamsDetailDTO, idx?: number): void {
    this.teamsForm.reset();
    this.teamsName.reset();

    this.isMemberModalActive = true;
    this.actionType = action;
    this.idxSelectedTeams = idx;
    if (this.actionType === 'Edit' && data) {
      this.selectedMember.personalNumber = data.personalNumber;
      this.selectedMember.personalName = data.personalName;
      this.selectedMember.personalEmail = data.email;
      this.selectedMember.personalImage = data.picture;
      this.teamsForm.patchValue({
        ...data
      });
      this.teamsName.patchValue(data.personalName);
    }
  }

  closeMemberModal(): void {
    this.isMemberModalActive = false;
    this.actionType = undefined;
  }

  closeCreateAudit(): void {
    this.location.back();
  }

  onFileChange(event: any): void {
    const fileInput = event.target;
    const file = fileInput.files?.[0];

    const allowedExtension = ['pdf', 'png', 'jpeg', 'jpg', 'doc', 'docx'];
    const extension = file.name.split('.')[file.name.split('.')?.length - 1];
    const size = file.size;

    if (allowedExtension.includes(extension)) {
      if (size <= 5000000) {
        this.auditSummaryForm.patchValue({
          fileSuratTugas: file.name
        });
        this.selectedFile = file;
        this.fileUrl = URL.createObjectURL(file);
      } else {
        this.messageUtil.swalMessage('File size must be less than 3 MB', 'warning');
      }
    } else {
      this.messageUtil.swalMessage('Please, upload PNG, PDF, JPEG, DOC, DOCX, or JPG files', 'warning');
    }
  }

  selectedPersonalNumber(item: SoeDTO): void {
    this.selectedMember = item;
    this.teamsName.patchValue(item.personalName); 
  }

  onSelectAuditNumber(item: AuditPlanDTO): void {
    this.auditSummaryForm.patchValue({
      planId: item.id
    });
  }

  addTeams(): void {
    let object: TeamsDetailDTO = {
      summaryId: this.teamsForm.value.summaryId,
      personalNumber: this.selectedMember.personalNumber,
      positionId: this.teamsForm.value.positionId,
      personalName: this.selectedMember.personalName,
      email: this.selectedMember.personalEmail,
      picture: this.selectedMember.personalImage,
      positions: {
        id: null,
        uniqueId: '',
        name: this.summaryPositionList.find((item: DropdownDTO) => item.id === this.teamsForm.value.positionId)?.name as string,
        createdAt: null,
        updatedAt: null
      }
    };
    if (this.actionType === 'Create') {
      this.teamsList.push(object);
    } else if (this.actionType === 'Edit') {
      object = {
        ...object,
        id: this.teamsForm.value.id
      }
      this.teamsList[this.idxSelectedTeams!] = object;
    }
    
    this.checkAllPositionAssigned();
    this.closeMemberModal();
  }

  checkAllPositionAssigned(): void {
    const teamsSelected: Array<number> = this.teamsList.map((item: TeamsDetailDTO) => item.positionId);
    const teamsList: Array<number> = this.summaryPositionList.map((item: DropdownDTO) => item.id);
    this.isAllPositionAssigned = this.arraysHaveSimilarItems(this.removeDuplicates(teamsSelected), teamsList);
  }

  removeDuplicates(arr: Array<number>): Array<number> {
    return arr.filter((item, index) => arr.indexOf(item) === index);
  }

  arraysHaveSimilarItems(arr1: Array<number>, arr2: Array<number>): boolean {
    // Check if both arrays have the same length
    if (arr1.length !== arr2.length) {
        return false;
    }

    // Check if every element of arr1 is included in arr2
    return arr1.every(item => arr2.includes(item));
}

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteTeams(idx: number): void {
    this.teamsList = this.teamsList.slice(0, idx).concat(this.teamsList.slice(idx + 1));

    this.checkAllPositionAssigned();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  onSubmitData(): void {
    this.isLoading = true;

    if (this.selectedFile) {
      const formData = new FormData();
      formData.append('file', this.selectedFile, this.auditSummaryForm.value.name);
      formData.append('projectName', 'audit-ti');
      formData.append('projectUser', this.userInfo.personalNumber);
      formData.append('publicStatus', 'public');
  
      this.uploadFileService
        .storeData(formData)
        .pipe(
          tap({
            next: (val) => {
              this.postAuditSummaryData(val.file.filename);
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
      this.postAuditSummaryData();
    }
  }

  postAuditSummaryData(fileName?: string): void {
    const teamsArray: Array<TeamsRequestBodyDTO> = this.teamsList.map((teamsItem: TeamsDetailDTO) => {
      if (teamsItem.id) {
        return {
          id: teamsItem.id,
          summaryId: teamsItem.summaryId,
          personalNumber: teamsItem.personalNumber,
          positionId: teamsItem.positionId
        };
      } else {
        return {
          summaryId: teamsItem.summaryId,
          personalNumber: teamsItem.personalNumber,
          positionId: teamsItem.positionId
        };
      }
    });
    const auditSummaryObject: AuditSummaryRequestBodyDTO = {
      ...this.auditSummaryForm.value,
      fileSuratTugas: fileName ? fileName : this.auditSummaryForm.value.fileSuratTugas,
      planStart: new Date(this.auditSummaryForm.value.planStart),
      planEnd: new Date(this.auditSummaryForm.value.planEnd),
      actualStart: this.auditSummaryForm.value.actualStart ? new Date(this.auditSummaryForm.value.actualStart) : this.auditSummaryForm.value.actualStart,
      actualEnd: this.auditSummaryForm.value.actualEnd ? new Date(this.auditSummaryForm.value.actualEnd) : this.auditSummaryForm.value.actualEnd,
      teams: teamsArray
    };

    if (this.pageName === 'Create') {
      this.auditSummaryService
        .storeAuditSummaryData({
          ...auditSummaryObject,
          createdBy: this.userInfo.personalNumber
        })
        .pipe(
          tap({
            next: async (val: ResponseMaster<'data', AuditSummaryDTO>) => {
              this.auditSummaryUniqueId = val.data.uniqueId;

              const personTargetNotification: Array<string> = teamsArray.map(
                (item: TeamsRequestBodyDTO) => item.personalNumber).filter(
                  (item: string) => item !== this.userInfo.personalNumber
                );
              
              await this.notificationService.postNotifications({
                message: this.userInfo.personalName + ' (' + this.role + ') has created Audit Summary with subject ' + val.data.subject,
                data: personTargetNotification,
                id: this.auditSummaryUniqueId,
                userInfo: this.userInfo,
                role: this.role,
                path: '/audit-summary/detail'
              });

              this.messageUtil.swalMessage('Create data successfully', 'success');
              this.router.navigate(['/audit-summary']);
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
  
              this.isLoading = false;
            }
          }),
          takeUntil(this.unsubscribe$)
        )
        .subscribe();
    } else if (this.pageName === 'Edit') {
      this.auditSummaryService
        .updateAuditSummaryData(this.auditSummaryUniqueId, auditSummaryObject)
        .pipe(
          tap({
            next: (_) => {
              this.messageUtil.swalMessage('Update data successfully', 'success');
              this.router.navigate(['/audit-summary']);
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
  
              this.isLoading = false;
            }
          }),
          takeUntil(this.unsubscribe$)
        )
        .subscribe();
    }
  }
}
