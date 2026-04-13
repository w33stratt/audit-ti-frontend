import { DatePipe, Location } from '@angular/common';
import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { 
  faXmark,
  faAngleRight,
  faPencil,
  faTrash,
  faPlus,
  faBell,
  faCircleCheck,
  faCheck,
  faCircleXmark,
  faEye
} from '@fortawesome/free-solid-svg-icons';
import { AuditFindingStatusEnum } from '../../../enums/audit-finding-status.enum';
import { AuditFindingProgressEnum } from '../../../enums/audit-finding-progress.enum';
import { ActionTypeEnum } from 'src/app/core/enums/action-type.enum';
import { AuditFindingStatusDTO } from '../../../dtos/audit-finding-status.dto';
import { AuditFindingProgressDTO } from '../../../dtos/audit-finding-progress.dto';
import { AppStateDTO } from 'src/app/core/dtos/app-state.dto';
import { Store } from '@ngrx/store';
import { Subject, takeUntil, tap } from 'rxjs';
import { DropdownDTO } from 'src/app/core/dtos/dropdown.dto';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { TemporaryFindingListFeatureState } from 'src/app/shared/store/features/temporary-finding-list.feature';
import { AuditFindingTemporaryDTO } from '../../../dtos/audit-finding-temporary.dto';
import { browserRefresh } from 'src/app/app.component';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { RecommendationRequestBodyDTO } from '../../../dtos/recommendation-request-body.dto';
import { ProgressRequestBodyDTO } from '../../../dtos/progress-request-body.dto';
import { AuditFindingRequestBodyDTO } from '../../../dtos/audit-finding-request-body.dto';
import { ActivatedRoute, Router } from '@angular/router';
import { AuditFindingService } from '../../../services/audit-finding.service';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { ObjectDetailDTO } from 'src/app/core/dtos/object-detail.dto';
import { AuditFindingDTO } from '../../../dtos/audit-finding.dto';
import { RecommendationDTO } from '../../../dtos/recommendation.dto';
import { ProgressDTO } from '../../../dtos/progress.dto';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { onRemoveSelectedTemporaryFinding } from 'src/app/shared/store/actions/temporary-finding-list.action';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';
import { ProgressMediaService } from 'src/app/pages/master-data/progress-media/services/progress-media.service';
import { AuditFindingTemporaryService } from '../../../services/audit-finding-temporary.service';
import { ApprovalRequestBodyDTO } from 'src/app/core/dtos/approval-request-body.dto';
import { NotificationService } from 'src/app/core/services/notification.service';
import { PersonalDTO } from 'src/app/pages/audit-program/dtos/summary-number.dto';
import { ResponseMaster } from 'src/app/core/services/http.service';

type ActionTypeKey = keyof typeof ActionTypeEnum;

@Component({
  selector: 'app-audit-finding-form',
  templateUrl: './audit-finding-form.component.html',
  styleUrls: ['./audit-finding-form.component.css']
})
export class AuditFindingFormComponent implements OnInit, OnDestroy {

  @Input() title: string = '';
  @Input() isEnable: boolean = true;

  faXmark = faXmark;
  faAngleRight = faAngleRight;
  faPencil = faPencil;
  faTrash = faTrash;
  faPlus = faPlus;
  faBell = faBell;
  faCircleCheck = faCircleCheck;
  faCheck = faCheck;
  faCircleXmark = faCircleXmark;
  faEye = faEye;

  private readonly unsubscribe$: Subject<void> = new Subject();

  isRecommendationModalActive: boolean = false;
  isProgressModalActive: boolean = false;
  actionType: ActionTypeKey | undefined;
  mediaList: Array<DropdownDTO> = [];
  auditFindingForm: FormGroup = <FormGroup>{};
  recommendationForm: FormGroup = <FormGroup>{};
  temporaryFindingForm: FormGroup = <FormGroup>{};
  progressForm: FormGroup = <FormGroup>{};
  recommendationList: Array<RecommendationDTO> = [];
  progressList: Array<ProgressDTO> = [];
  tat: FormControl = new FormControl<string>('');
  idxSelectedRecommendation: number | undefined;
  progressSelected: ProgressDTO = <ProgressDTO>{};

  temporaryList: Array<AuditFindingTemporaryDTO> = [];

  messageUtil: MessageUtil = new MessageUtil;
  auditFindingUniqueId: string = '';
  pageName: ActionTypeKey | undefined;
  isLoading: boolean = false;
  isLoadingSelect: boolean = false;
  auditFindingDetailData: AuditFindingDTO = <AuditFindingDTO>{};
  findingId: number | undefined;
  role: string = '';
  userInfo: SoeDTO = <SoeDTO>{};
  isAuditFindingRelease: boolean = false;
  recommendationSelected: string = '';
  progressFromRecommendationSelectedList: Array<ProgressDTO> = [];
  reasonOfReject: FormControl = new FormControl<string>('', [Validators.required]);
  isRejectModalActive: boolean = false;
  targetNotification: Array<string> = [];

  statusDropdown: Array<AuditFindingStatusDTO> = [
    {
      key: 'OPEN',
      value: AuditFindingStatusEnum.OPEN
    },
    {
      key: 'CLOSED',
      value: AuditFindingStatusEnum.CLOSED
    }
  ];
  progressDropdown: Array<AuditFindingProgressDTO> = [
    {
      key: 'UNDER_REVIEW',
      value: AuditFindingProgressEnum.UNDER_REVIEW
    },
    {
      key: 'CLOSED',
      value: AuditFindingProgressEnum.CLOSED
    }
  ];

  constructor(
    private readonly location: Location,
    private readonly router: Router,
    private readonly route: ActivatedRoute,
    private readonly formBuilder: FormBuilder,
    private readonly auditFindingService: AuditFindingService,
    private readonly localStorageService: LocalStorageService,
    private readonly store: Store<AppStateDTO>,
    private readonly datePipe: DatePipe,
    private readonly progressMediaService: ProgressMediaService,
    private readonly notificationService: NotificationService,
    private readonly auditFindingTemporaryService: AuditFindingTemporaryService,
  ) {
    const auditFindingUniqueId = this.route.snapshot.paramMap.get('uniqueId') as string;
    const pageName = this.route.snapshot.data['breadcrumb'].label.split(' ')[0];

    this.auditFindingUniqueId = auditFindingUniqueId;
    this.pageName = pageName;
  }

  ngOnInit(): void {
    this.createForm();

    if (browserRefresh) {
      this.location.back();
    } else {
      this.initData();
  
      this.auditFindingForm.controls['temporaryFindingId'].valueChanges.subscribe((val: number) => {
        if (val) {
          this.mappingDataTemporaryFinding(val);

          const teams = this.temporaryList.find((item: AuditFindingTemporaryDTO) => item.id === val)?.programs.summaries.teams as Array<PersonalDTO>;

          if (teams) this.targetNotification = teams.map((item: PersonalDTO) => item.personalNumber).filter((personalNumber: string) => personalNumber !== this.userInfo.personalNumber);
        }
      });
      this.auditFindingForm.controls['targetDate'].valueChanges.subscribe((val: string) => {
        const selectedDate = new Date(val) as Date;
        const currentDate = new Date() as Date;
        const dif = (selectedDate.getTime() - currentDate.getTime()) / (1000 * 3600 * 24) as number;
        const days = Math.ceil(dif) as number;
        
        this.tat.patchValue(days + ' day' + (days > 1 ? 's' : ''));
      });
    }
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
    this.store.dispatch(onRemoveSelectedTemporaryFinding());
  }

  initData(): void {
    this.getRoleFromLocalStorage();
    this.getUserDataFromLocalStorage();
    this.getProgressMediaData();

    if (this.auditFindingUniqueId) {
      this.getAuditFindingById(this.auditFindingUniqueId);
    } else {
      this.getAuditFindingTemporaryData({
        myProject: this.userInfo.personalNumber
      });
    }
  }

  mappingDataTemporaryFinding(temporaryFindingid: number): void {
    const object = this.temporaryList.find((item: AuditFindingTemporaryDTO) => item.id === temporaryFindingid) as AuditFindingTemporaryDTO;
    if (object) {
      this.temporaryFindingForm.patchValue({
        auditNum: object.programs.summaries.plans.auditNum,
        noSuratTugas: object.programs.summaries.noSuratTugas,
        number: object.programs.number,
        title: object.programs.title,
        condition: object.condition,
        impact: object.impact,
        rootCause: object.rootCause,
        currency: object.currency,
        value: object.value,
        dinas: object.auditees.dinas,
        vp: object.auditees.personalNameVp + ' (' + object.auditees.personalPosition + ')'
      });
  
      this.recommendationList = [];
      object.proposeRecommendation.map((val: string) => {
        this.recommendationList.push({
          ...this.recommendationForm.value,
          description: val
        });
      });
    }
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
      auditNum: new FormControl<string>('', [Validators.required]),
      noSuratTugas: new FormControl<string>('', [Validators.required]),
      number: new FormControl<number | null>(null, [Validators.required]),
      title: new FormControl<string>('', [Validators.required]),
      condition: new FormControl<string>('', [Validators.required]),
      impact: new FormControl<string>('', [Validators.required]),
      rootCause: new FormControl<string>('', [Validators.required]),
      currency: new FormControl<string>('', [Validators.required]),
      value: new FormControl<string>('', [Validators.required]),
      dinas: new FormControl<string>('', [Validators.required]),
      vp: new FormControl<string>('', [Validators.required]),
    });
    this.auditFindingForm = this.formBuilder.group({
      temporaryFindingId: new FormControl<number | null>(null, [Validators.required]),
      targetDate: new FormControl<string | null>(null, [Validators.required]),
      status: new FormControl<keyof typeof AuditFindingStatusEnum | null>('OPEN', [Validators.required]),
      realizationValue: new FormControl<number | null>(null),
    });
    this.recommendationForm = this.formBuilder.group({
      id: new FormControl<number | null>(null),
      findingId: new FormControl<number | null>(null),
      status: new FormControl<keyof typeof AuditFindingStatusEnum | null>(null, [Validators.required]),
      description: new FormControl<string>('', [Validators.required]),
      followUpPlan: new FormControl<string>('', [Validators.required]),
      dueDate: new FormControl<Date | null>(null, [Validators.required]),
    });
    this.progressForm = this.formBuilder.group({
      id: new FormControl<number | null>(null),
      findingId: new FormControl<number | null>(null),
      description: new FormControl<string>(''),
      name: new FormControl<string>('', [Validators.required]),
      position: new FormControl<string>('', [Validators.required]),
      mediaTypeId: new FormControl<number | null>(null, [Validators.required]),
      comment: new FormControl<string>(''),
      status: new FormControl<keyof typeof AuditFindingProgressEnum | null>(null, [Validators.required]),
      createdAt: new FormControl<Date>(new Date(), [Validators.required]),
    });
  }

  getAuditFindingById(uniqueId: string): void {
    this.isLoading = true;

    this.auditFindingService
      .getAuditFindingDataById(uniqueId)
      .pipe(
        tap({
          next: (val: ObjectDetailDTO<AuditFindingDTO>) => {
            this.auditFindingDetailData = val.data.item;

            if (this.isEnable && this.role === 'LEADER') {
              this.getAuditFindingTemporaryData({
                myProject: this.userInfo.personalNumber,
                foreignKeyId: this.auditFindingDetailData.temporaryFindingId
              });
            } else {
              this.getAuditFindingTemporaryData({
                foreignKeyId: this.auditFindingDetailData.temporaryFindingId
              });
            }

            this.findingId = this.auditFindingDetailData.id;
            
            this.auditFindingForm.patchValue({
              temporaryFindingId: this.auditFindingDetailData.temporaryFindingId,
              targetDate: this.datePipe.transform(this.auditFindingDetailData.targetDate, 'yyyy-MM-dd'),
              status: this.auditFindingDetailData.status,
              realizationValue: this.auditFindingDetailData.realizationValue,
            });
            
            this.recommendationList = this.auditFindingDetailData.recommendations;
            this.recommendationList.map((recommendationItem: RecommendationDTO) => {
              let recommendationProgress: Array<ProgressDTO> = recommendationItem.progresses;
              recommendationProgress = recommendationProgress.map((progressItem: ProgressDTO) => {
                return {
                  ...progressItem,
                  recommendation: recommendationItem.description
                }
              });
              this.progressList.push(...recommendationProgress);
            });

            this.progressFromRecommendationSelectedList = [...this.progressList];

            this.isLoading = false;
          },
          error: (_) => {
            this.messageUtil.swalMessage('Get detail data failed', 'error');

            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }

  getProgressMediaData(): void {
    this.progressMediaService
      .getProgressMediaData()
      .pipe(
        tap({
          next: (val: ObjectResultDTO<DropdownDTO>) => {
            this.mediaList = val.data.item;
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

  getAuditFindingTemporaryData(params?: object): void {
    this.isLoadingSelect = true;

    this.auditFindingTemporaryService
      .getAuditFindingTemporaryData(params)
      .pipe(
        tap({
          next: (val: ObjectResultDTO<AuditFindingTemporaryDTO>) => {
            this.temporaryList = val.data.item;

            const object = this.temporaryList.find((item: AuditFindingTemporaryDTO) => item.id === this.auditFindingDetailData.temporaryFindingId) as AuditFindingTemporaryDTO;

            if (object) {
              this.temporaryFindingForm.patchValue({
                auditNum: object.programs.summaries.plans.auditNum,
                noSuratTugas: object.programs.summaries.noSuratTugas,
                number: object.programs.number,
                title: object.programs.title,
                condition: object.condition,
                impact: object.impact,
                rootCause: object.rootCause,
                currency: object.currency,
                value: object.value,
                dinas: object.auditees.dinas,
                vp: object.auditees.personaNumberVp + ' - ' + object.auditees.personalNameVp + ' (' + object.auditees.personalPosition + ')'
              });
            }

            this.store
              .select('temporary')
              .pipe(
                tap((val: TemporaryFindingListFeatureState) => {
                  const temporaryFindingSelected = val.selectedTemporaryFinding;

                  if (Object.keys(temporaryFindingSelected).length) {
                    this.isAuditFindingRelease = true;
                    this.auditFindingForm.patchValue({
                      temporaryFindingId: temporaryFindingSelected.id
                    });

                    this.mappingDataTemporaryFinding(temporaryFindingSelected.id);
                  }
                }),
                takeUntil(this.unsubscribe$)
              )
              .subscribe();
            
            this.isLoadingSelect = false;
          },
          error: (error: HttpErrorResponse) => {
            const errorResponse = error.error as ErrorDTO;
            this.isLoadingSelect = false;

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

  closeCreateAudit(): void {
    this.location.back();
  }

  showRecommendationModal(action: ActionTypeKey, data?: RecommendationDTO, idx?: number): void {
    this.recommendationForm.reset();
    this.isRecommendationModalActive = true;
    this.actionType = action;
    this.idxSelectedRecommendation = idx;
    if (this.actionType === 'Edit' && data) {
      this.recommendationForm.patchValue({
        ...data,
        dueDate: this.datePipe.transform(data.dueDate, 'yyyy-MM-dd'),
      });
    } else if (this.actionType === 'Create') {
      if (this.findingId) this.recommendationForm.patchValue({ findingId: this.findingId });
    }
  }

  closeRecommendationModal(): void {
    this.isRecommendationModalActive = false;
    this.actionType = undefined;
  }

  showProgressModal(action: ActionTypeKey, data?: ProgressDTO): void {
    this.progressForm.reset();
    this.isProgressModalActive = true;
    this.actionType = action;

    this.progressForm.patchValue({
      name: this.userInfo.personalName,
      position: this.userInfo.personalTitle + ' dinas ' + this.userInfo.personalUnit.substring(0,2),
      status: 'UNDER_REVIEW'
    });

    if ((this.actionType === 'Edit' || this.actionType === 'Detail') && data) {
      this.progressSelected = data;

      this.recommendationSelected = data.recommendation as string;
      this.progressForm.patchValue({
        ...data,
        mediaTypeId: data.mediaType.id,
        createdAt: this.datePipe.transform(data.createdAt, 'yyyy-MM-dd'),
      });
    } else if (this.actionType === 'Create') {
      if (this.findingId) this.progressForm.patchValue({ findingId: this.findingId });
    }
  }

  closeProgressModal(): void {
    this.isProgressModalActive = false;
    this.actionType = undefined;
  }

  addRecommendation(): void {
    let object: RecommendationDTO = {
      ...this.recommendationForm.value
    };
    const isDataExist = this.recommendationList.map((item: RecommendationDTO) => item.description).includes(object.description);

    if (this.actionType === 'Create') {
      if (isDataExist) {
        this.messageUtil.swalMessage('The recommendation data is exist', 'warning');
      } else {
        this.recommendationList.push(object);
      }
    } else if (this.actionType === 'Edit') {
      this.recommendationList[this.idxSelectedRecommendation!] = object;
    }
    this.closeRecommendationModal();

    // Get target date from list of due date recommendations
    this.getTargetDate();

    // Get status from list of due date recommendations
    this.getUpdateStatus(this.recommendationForm.value.status);
  }

  getUpdateStatus(status?: 'OPEN' | 'CLOSED'): void {
    const arrayStatus = this.recommendationList.map((item: RecommendationDTO) => item.status);
    if (arrayStatus.includes('OPEN')) {
      this.auditFindingForm.patchValue({
        status: 'OPEN'
      });
    } else {
      this.auditFindingForm.patchValue({
        status: 'CLOSED'
      });
    }

    if (status) {
      const seletedRecommendation = this.recommendationList[this.idxSelectedRecommendation!];
      this.progressList = this.progressList.map((item: ProgressDTO) => {
        if (item.recommendation === seletedRecommendation.description) {
          if (status === 'OPEN') {
            return {
              ...item,
              status: 'UNDER_REVIEW'
            };
          } else {
            return {
              ...item,
              status: 'CLOSED'
            };
          }
        } else {
          return item;
        }
      });

      const recommendationProgress: Array<ProgressDTO> = this.progressList.filter((item: ProgressDTO) => item.recommendation === seletedRecommendation.description);
      this.progressFromRecommendationSelectedList = recommendationProgress.map((item: ProgressDTO) => {
        if (status === 'OPEN') {
          return {
            ...item,
            status: 'UNDER_REVIEW'
          };
        } else {
          return {
            ...item,
            status: 'CLOSED'
          };
        }
      });
    }
  }

  getTargetDate(): void {
    const dateArray: Array<Date> = [...this.recommendationList.map((item: RecommendationDTO) => new Date(item.dueDate))];

    // Use the spread operator to convert Date objects to timestamps
    const timestamps: Array<number> = dateArray.map(date => date.getTime());

    // Use Math.max to find the maximum timestamp
    const maxTimestamp: number = Math.max(...timestamps);

    // Convert the max timestamp back to a Date object
    const maxDate: Date = new Date(maxTimestamp);

    this.auditFindingForm.patchValue({
      targetDate: this.datePipe.transform(maxDate, 'yyyy-MM-dd'),
    });
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteRecommendation(idx: number): void {
    this.recommendationList = this.recommendationList.slice(0, idx).concat(this.recommendationList.slice(idx + 1));

    // Get target date from list of due date recommendations
    this.getTargetDate();

    // Get status from list of due date recommendations
    this.getUpdateStatus();
  }

  addProgress(): void {
    let object: ProgressDTO = {
      id: this.progressForm.value.id,
      findingId: this.progressForm.value.findingId,
      name: this.progressForm.value.name,
      position: this.progressForm.value.position,
      description: this.progressForm.value.description,
      comment: this.progressForm.value.comment,
      status: this.progressForm.value.status,
      mediaType: this.mediaList.find((item: DropdownDTO) => item.id === this.progressForm.value.mediaTypeId) as DropdownDTO,
      recommendation: this.recommendationSelected
    };
    if (this.actionType === 'Create') {
      object = {
        ...object,
        createdAt: this.progressForm.value.createdAt,
        createdBy: this.userInfo.personalNumber,
      }
      this.progressList.push(object);
      this.progressFromRecommendationSelectedList = this.progressList.filter((item: ProgressDTO) => item.recommendation === this.recommendationSelected);
    } else if (this.actionType === 'Edit') {
      object = {
        ...object,
        id: this.progressForm.value.id,
        createdAt: this.progressSelected.createdAt,
        createdBy: this.progressSelected.createdBy,
      }
      const objIdx = this.progressList.findIndex((item: ProgressDTO) => item.createdAt === this.progressSelected.createdAt);
      this.progressList[objIdx] = object;
      
      this.progressFromRecommendationSelectedList = this.progressList.filter((item: ProgressDTO) => item.recommendation === this.recommendationSelected);
    }
    this.closeProgressModal();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteProgress(idx: number): void {
    this.progressList = this.progressList.slice(0, idx).concat(this.progressList.slice(idx + 1));
    if (this.recommendationSelected) {
      this.progressFromRecommendationSelectedList = this.progressList.filter((item: ProgressDTO) => item.recommendation === this.recommendationSelected);
    } else {
      this.progressFromRecommendationSelectedList = [...this.progressList];
    }
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  onSubmitData(): void {
    this.isLoading = true;

    const recommendationRequestBodyArray: Array<RecommendationRequestBodyDTO> = this.recommendationList.map((recommendationItem: RecommendationDTO) => {
      const recommendationProgress: Array<ProgressDTO> = this.progressList.filter((item: ProgressDTO) => item.recommendation === recommendationItem.description);
      const progressRequestBodyArray: Array<ProgressRequestBodyDTO> = recommendationProgress.map((progressItem: ProgressDTO) => {
        const item = {
          findingId: progressItem.findingId,
          description: progressItem.description,
          comment: progressItem.comment,
          status: progressItem.status,
          mediaTypeId: progressItem.mediaType.id,
          createdBy: progressItem.createdBy
        } as ProgressRequestBodyDTO;
        if (progressItem.id) {
          return {
            ...item,
            id: progressItem.id
          };
        }
        return item;
      });
      let item = {
        findingId: recommendationItem.findingId,
        status: recommendationItem.status,
        description: recommendationItem.description,
        followUpPlan: recommendationItem.followUpPlan,
        dueDate: new Date(recommendationItem.dueDate)
      } as RecommendationRequestBodyDTO;
      if (progressRequestBodyArray.length) {
        item = {
          ...item,
          progresses: progressRequestBodyArray
        }
      }
      if (recommendationItem.id) {
        return {
          ...item,
          id: recommendationItem.id
        };
      }
      return item;
    });
    const auditFindingObject: AuditFindingRequestBodyDTO = {
      ...this.auditFindingForm.value,
      targetDate: new Date(this.auditFindingForm.value.targetDate),
      recommendations: recommendationRequestBodyArray,

      condition: this.temporaryFindingForm.value.condition,
      impact: this.temporaryFindingForm.value.impact,
      rootCause: this.temporaryFindingForm.value.rootCause,
      currency: this.temporaryFindingForm.value.currency,
      value: this.temporaryFindingForm.value.value
    };

    if (this.pageName === 'Create') {
      this.auditFindingService
      .storeAuditFindingData({
        ...auditFindingObject,
        createdBy: this.userInfo.personalNumber
      })
      .pipe(
        tap({
          next: async (val: ResponseMaster<'data', AuditFindingDTO>) => {
            this.auditFindingUniqueId = val.data.uniqueId;
            const object = this.temporaryList.find((item: AuditFindingTemporaryDTO) => item.id === val.data.temporaryFindingId);

            const personTargetNotification: Array<string> = this.targetNotification;

            await this.notificationService.postNotifications({
              message: this.userInfo.personalName + ' (' + this.role + ') has created Audit Finding with title ' + object?.title,
              data: personTargetNotification,
              id: this.auditFindingUniqueId,
              userInfo: this.userInfo,
              role: this.role,
              path: '/audit-finding/detail-finding'
            });

            this.messageUtil.swalMessage('Create data successfully', 'success');
            this.router.navigate(['/audit-finding']);
          },
          error: (_) => {
            this.messageUtil.swalMessage('Create data failed', 'error');

            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
    } else if (this.pageName === 'Edit') {
      this.auditFindingService
        .updateAuditFindingData(this.auditFindingUniqueId, auditFindingObject)
        .pipe(
          tap({
            next: async (val: ObjectDetailDTO<any>) => {
              const object = this.temporaryList.find((item: AuditFindingTemporaryDTO) => item.id === val.data.item.temporaryFindingId);

              const objectSupervisor = this.auditFindingDetailData.temporaryFindings.programs.summaries.teams.find((item: PersonalDTO) => item.positionId === 2) as PersonalDTO;
              const personTargetNotification: Array<string> = [objectSupervisor.personalNumber];

              await this.notificationService.postNotifications({
                message: this.userInfo.personalName + ' (' + this.role + ') has updated Audit Finding with title ' + object?.title,
                data: personTargetNotification,
                id: this.auditFindingUniqueId,
                userInfo: this.userInfo,
                role: this.role,
                path: '/audit-finding/detail-finding'
              });
              this.messageUtil.swalMessage('Update data successfully', 'success');

              this.router.navigate(['/audit-finding']);
            },
            error: (_) => {
              this.messageUtil.swalMessage('Update data failed', 'error');

              this.isLoading = false;
            }
          }),
          takeUntil(this.unsubscribe$)
        )
        .subscribe();
    }
  }

  onSelectRecommendation(name: string): void {
    if (this.recommendationSelected === name) {
      this.recommendationSelected = '';
      this.progressFromRecommendationSelectedList = [...this.progressList];
    } else {
      this.progressFromRecommendationSelectedList = this.progressList.filter((item: ProgressDTO) => item.recommendation === name);
      this.recommendationSelected = name;
    }
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to approve this data?',
    icon: 'question',
  })
  approveAuditFiding(): void {
    this.isLoading = true;

    const object: ApprovalRequestBodyDTO = {
      roleUser: this.role,
      approvalStatus: 'Approved'
    };

    this.auditFindingService
      .updateApprovalAuditFinding(this.auditFindingUniqueId, object)
      .pipe(
        tap({
          next: async (val: ObjectDetailDTO<any>) => {
            const object = this.temporaryList.find((item: AuditFindingTemporaryDTO) => item.id === val.data.item.temporaryFindingId);

            let targetNotification: Array<string> = [];

            if (this.role === 'SUPERVISOR') {
              const objectCae = this.auditFindingDetailData.temporaryFindings.programs.summaries.teams.find((item: PersonalDTO) => item.positionId === 1) as PersonalDTO;
              targetNotification = [objectCae.personalNumber];
            } else if (this.role === 'CAE') {
              const objectLeader = this.auditFindingDetailData.temporaryFindings.programs.summaries.teams.find((item: PersonalDTO) => item.positionId === 3) as PersonalDTO;
              targetNotification = [objectLeader.personalNumber];
            }
            const personTargetNotification: Array<string> = targetNotification;

            await this.notificationService.postNotifications({
              message: this.userInfo.personalName + ' (' + this.role + ') has approved Audit Finding with title ' + object?.title,
              data: personTargetNotification,
              id: this.auditFindingUniqueId,
              userInfo: this.userInfo,
              role: this.role,
              path: '/audit-finding/detail-finding'
            });

            this.messageUtil.swalMessage('Approve data successfully', 'success');
            this.router.navigate(['/audit-finding']);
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
  rejectAuditFiding(): void {
    this.closeRejectModal();
    this.isLoading = true;

    const object: ApprovalRequestBodyDTO = {
      roleUser: this.role,
      approvalStatus: 'Rejected',
      reason: this.reasonOfReject.value
    };

    this.auditFindingService
      .updateApprovalAuditFinding(this.auditFindingUniqueId, object)
      .pipe(
        tap({
          next: async (val: ObjectDetailDTO<any>) => {
            const object = this.temporaryList.find((item: AuditFindingTemporaryDTO) => item.id === val.data.item.temporaryFindingId);

            let targetNotification: Array<string> = [];

            if (this.role === 'CAE') {
              const objectSupervisor = this.auditFindingDetailData.temporaryFindings.programs.summaries.teams.find((item: PersonalDTO) => item.positionId === 2) as PersonalDTO;
              targetNotification = [objectSupervisor.personalNumber];
            } else if (this.role === 'SUPERVISOR') {
              const objectLeader = this.auditFindingDetailData.temporaryFindings.programs.summaries.teams.find((item: PersonalDTO) => item.positionId === 3) as PersonalDTO;
              targetNotification = [objectLeader.personalNumber];
            } 
            const personTargetNotification: Array<string> = targetNotification;

            await this.notificationService.postNotifications({
              message: this.userInfo.personalName + ' (' + this.role + ') has rejected Audit Finding with title ' + object?.title,
              data: personTargetNotification,
              id: this.auditFindingUniqueId,
              userInfo: this.userInfo,
              role: this.role,
              path: '/audit-finding/detail-finding'
            });

            this.messageUtil.swalMessage('Reject data successfully', 'success');
            this.router.navigate(['/audit-finding']);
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

  showRejectModal(): void {
    this.reasonOfReject.reset();
    this.isRejectModalActive = true;
  }

  closeRejectModal(): void {
    this.isRejectModalActive = false;
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to send email notification for this data?',
    icon: 'question',
  })
  sendEmailNotification(id: string): void {
    this.auditFindingService
      .sendEmailNotificationAuditFindingRecommendation(id)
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
