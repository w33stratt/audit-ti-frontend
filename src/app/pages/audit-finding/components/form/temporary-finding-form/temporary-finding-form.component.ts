import { Location } from '@angular/common';
import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil, tap } from 'rxjs';
import { 
  faXmark,
  faAngleRight,
  faAngleLeft,
  faCircleCheck,
  faPlus,
  faMinus,
  faFloppyDisk
} from '@fortawesome/free-solid-svg-icons';
import { browserRefresh } from 'src/app/app.component';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { TemporaryFindingAuditeeDTO } from '../../../dtos/temporary-finding-auditee.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';
import { TemporaryFindingProgramDTO } from '../../../dtos/temporary-finding-program.dto';
import { DropdownDTO } from 'src/app/core/dtos/dropdown.dto';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { TemporaryFindingProgramService } from '../../../services/temporary-finding-program.service';
import { UsersService } from 'src/app/pages/master-data/users/services/users.service';
import { ProgramSubclassificationService } from 'src/app/pages/master-data/program-subclassification/services/program-subclassification.service';
import { ProgramClassificationService } from 'src/app/pages/master-data/program-classification/services/program-classification.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ObjectDetailDTO } from 'src/app/core/dtos/object-detail.dto';
import { TemporaryFindingService } from '../../../services/temporary-finding.service';
import { TemporaryFindingDetailDTO } from '../../../dtos/temporary-finding-detail.dto';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { ApprovalRequestBodyDTO } from 'src/app/core/dtos/approval-request-body.dto';
import { TemporaryFindingRequestBodyDTO } from '../../../dtos/temporary-finding-request-body.dto';
import { ReviewsDTO } from '../../../dtos/reviews.dto';
import { NotificationService } from 'src/app/core/services/notification.service';
import { PersonalDTO } from 'src/app/pages/audit-program/dtos/summary-number.dto';

@Component({
  selector: 'app-temporary-finding-form',
  templateUrl: './temporary-finding-form.component.html',
  styleUrls: ['./temporary-finding-form.component.css']
})
export class TemporaryFindingFormComponent implements OnInit, OnDestroy {

  @Input() title: string = '';
  @Input() isEnable: boolean = true;

  faXmark = faXmark;
  faAngleRight = faAngleRight;
  faCircleCheck = faCircleCheck;
  faAngleLeft = faAngleLeft;
  faPlus = faPlus;
  faMinus = faMinus;
  faFloppyDisk = faFloppyDisk;

  private readonly unsubscribe$: Subject<void> = new Subject();

  auditeeForm!: FormArray<FormGroup>;
  temporaryFindingForm: FormGroup = <FormGroup>{};
  role: string = '';
  userInfo: SoeDTO = <SoeDTO>{};
  messageUtil: MessageUtil = new MessageUtil;
  isLoading: boolean = false;
  programList: Array<TemporaryFindingProgramDTO> = [];
  classList: Array<DropdownDTO> = [];
  subclassList: Array<DropdownDTO> = [];
  subclassListByClass: Array<DropdownDTO> = [];
  auditeeList: Array<TemporaryFindingAuditeeDTO> = [];
  temporaryFindingUniqueId: string = '';
  temporaryFindingDetailData: TemporaryFindingDetailDTO = <TemporaryFindingDetailDTO>{};
  reasonOfReject: FormControl = new FormControl<string>('', [Validators.required]);
  noSuratTugas: FormControl = new FormControl('');
  isRejectModalActive: boolean = false;
  reviewsData: Array<ReviewsDTO> = [];

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly location: Location,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly localStorageService: LocalStorageService,
    private readonly temporaryFindingService: TemporaryFindingService,
    private readonly usersService: UsersService,
    private readonly temporaryFindingProgramService: TemporaryFindingProgramService,
    private readonly programSubclassificationService: ProgramSubclassificationService,
    private readonly programClassificationService: ProgramClassificationService,
    private readonly notificationService: NotificationService,
  ) {
    const temporaryFindingUniqueId = this.route.snapshot.paramMap.get('uniqueId') as string;

    this.temporaryFindingUniqueId = temporaryFindingUniqueId;
  }

  ngOnInit(): void {
    this.createForm();
    if (browserRefresh) {
      this.location.back();
    } else {
      this.initData();
    }
  }

  initData(): void {
    this.getRoleFromLocalStorage();
    this.getUserDataFromLocalStorage();
    this.getTemporaryFindingById();

    this.getUsersData();
    this.getProgramClassificationData();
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
      rootCause: new FormControl<string>('', [Validators.required]),
      findingClassId: new FormControl<number | null>(null, [Validators.required]),
      subFindingClassId: new FormControl<number | null>(null, [Validators.required]),
      value: new FormControl<number | null>(null),
      currency: new FormControl<string>('')
    });
    this.auditeeForm = this.formBuilder.array<FormGroup>([], Validators.required);

    const form = this.formBuilder.group({ 
      auditeeId: new FormControl<number | null>(null, [Validators.required]),
      proposeRecommendation: new FormControl<string>('', [Validators.required])
    });
    this.auditeeForm.push(form);
  }

  getTemporaryFindingById(): void {
    this.isLoading = true;

    this.temporaryFindingService
      .getTemporaryFindingDataById(this.temporaryFindingUniqueId)
      .pipe(
        tap({
          next: (val: ObjectDetailDTO<TemporaryFindingDetailDTO>) => {
            this.getProgramSubclassificationData();

            this.temporaryFindingDetailData = val.data.item;

            if (this.isEnable && this.role === 'MEMBER') {
              this.getTemporaryFindingProgramData({
                myProject: this.userInfo.personalNumber
              });
            } else {
              this.getTemporaryFindingProgramData({
                foreignKeyId: this.temporaryFindingDetailData.programId
              });
            }

            this.reviewsData = this.temporaryFindingDetailData.temporaryFindingReview;
            this.temporaryFindingForm.patchValue({
              ...this.temporaryFindingDetailData
            });
            this.noSuratTugas.patchValue(this.temporaryFindingDetailData.programs.summaries.noSuratTugas);
      
            this.auditeeForm.clear();
            this.temporaryFindingDetailData.proposeRecommendation.map((item: string) => {
              const form = this.formBuilder.group({ 
                auditeeId: new FormControl<number | null>(this.temporaryFindingDetailData.auditeeId, [Validators.required]),
                proposeRecommendation: new FormControl<string>(item, [Validators.required])
              });
              this.auditeeForm.push(form);
            });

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
    this.temporaryFindingProgramService
      .getTemporaryFindingProgramData(params)
      .pipe(
        tap({
          next: (val: ObjectResultDTO<TemporaryFindingProgramDTO>) => {
            this.programList = val.data.item;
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
            this.subclassListByClass = this.subclassList.filter((item: DropdownDTO) => item.findingClassId === this.temporaryFindingDetailData.findingClassId);  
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

  auditeeBtnAction(index: number): void {
    if (this.auditeeForm.length < 5) {
      if (index === 0) {
        const form = this.formBuilder.group({ 
          auditeeId: new FormControl<number | null>(this.temporaryFindingDetailData.auditeeId, [Validators.required]),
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

  closeEditAudit(): void {
    this.location.back();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to approve this data?',
    icon: 'question',
  })
  approveTemporaryFiding(): void {
    this.closeRejectModal();
    this.isLoading = true;

    const object: ApprovalRequestBodyDTO = {
      roleUser: this.role,
      approvalStatus: 'Approved'
    };

    this.temporaryFindingService
      .updateApprovalTemporaryFinding(this.temporaryFindingUniqueId, object)
      .pipe(
        tap({
          next: async (val: ObjectDetailDTO<any>) => {
            const objectAuditee = this.auditeeList.find((item: TemporaryFindingAuditeeDTO) => item.id === val.data.item.auditeeId);
            let targetNotification: Array<string> = [];

            if (this.role === 'LEADER') {
              const objectSupervisor = this.temporaryFindingDetailData.programs.summaries.teams.find((item: PersonalDTO) => item.positionId === 2) as PersonalDTO;
              targetNotification = [objectSupervisor.personalNumber];
            } else if (this.role === 'SUPERVISOR') {
              const objectCae = this.temporaryFindingDetailData.programs.summaries.teams.find((item: PersonalDTO) => item.positionId === 1) as PersonalDTO;
              targetNotification = [objectCae.personalNumber];
            } else if (this.role === 'CAE') {
              const objectLeader = this.temporaryFindingDetailData.programs.summaries.teams.find((item: PersonalDTO) => item.positionId === 3) as PersonalDTO;
              targetNotification = [objectLeader.personalNumber];
            }

            const personTargetNotification: Array<string> = targetNotification;

            await this.notificationService.postNotifications({
              message: this.userInfo.personalName + ' (' + this.role + ') has approved Temporary Finding for dinas ' + objectAuditee?.dinas + ' with title ' + val.data.item.title,
              data: personTargetNotification,
              id: this.temporaryFindingUniqueId,
              userInfo: this.userInfo,
              role: this.role,
              path: '/audit-finding/detail-temporary'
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
  rejectTemporaryFiding(): void {
    this.closeRejectModal();
    this.isLoading = true;

    const object: ApprovalRequestBodyDTO = {
      roleUser: this.role,
      approvalStatus: 'Rejected',
      reason: this.reasonOfReject.value
    };

    this.temporaryFindingService
      .updateApprovalTemporaryFinding(this.temporaryFindingUniqueId, object)
      .pipe(
        tap({
          next: async (val: ObjectDetailDTO<any>) => {
            const objectAuditee = this.auditeeList.find((item: TemporaryFindingAuditeeDTO) => item.id === val.data.item.auditeeId);
            let targetNotification: Array<string> = [];

            if (this.role === 'CAE') {
              const objectSupervisor = this.temporaryFindingDetailData.programs.summaries.teams.find((item: PersonalDTO) => item.positionId === 2) as PersonalDTO;
              targetNotification = [objectSupervisor.personalNumber];
            } else if (this.role === 'SUPERVISOR') {
              const objectLeader = this.temporaryFindingDetailData.programs.summaries.teams.find((item: PersonalDTO) => item.positionId === 3) as PersonalDTO;
              targetNotification = [objectLeader.personalNumber];
            } else if (this.role === 'LEADER') {
              targetNotification = [...this.temporaryFindingDetailData.programs.examiner];
            }

            const personTargetNotification: Array<string> = targetNotification;

            await this.notificationService.postNotifications({
              message: this.userInfo.personalName + ' (' + this.role + ') has rejected Temporary Finding for dinas ' + objectAuditee?.dinas + ' with title ' + val.data.item.title,
              data: personTargetNotification,
              id: this.temporaryFindingUniqueId,
              userInfo: this.userInfo,
              role: this.role,
              path: '/audit-finding/detail-temporary'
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
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  onSubmitData(): void {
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
            next: async (val: ObjectDetailDTO<any>) => {
              const objectAuditee = this.auditeeList.find((item: TemporaryFindingAuditeeDTO) => item.id === val.data.item.auditeeId);
              let targetNotification: Array<string> = [];

              if (this.role === 'MEMBER') {
                const objectLeader = this.temporaryFindingDetailData.programs.summaries.teams.find((item: PersonalDTO) => item.positionId === 3) as PersonalDTO;
                targetNotification = [objectLeader.personalNumber];
              }
              
              const personTargetNotification: Array<string> = targetNotification;

              await this.notificationService.postNotifications({
                message: this.userInfo.personalName + ' (' + this.role + ') has updated Temporary Finding for dinas ' + objectAuditee?.dinas + ' with title ' + val.data.item.title,
                data: personTargetNotification,
                id: this.temporaryFindingUniqueId,
                userInfo: this.userInfo,
                role: this.role,
                path: '/audit-finding/detail-temporary'
              });
            
              this.messageUtil.swalMessage('Successfully updated', 'success');
              this.router.navigate(['/audit-finding']);
            },
            error: (_) => {
              this.messageUtil.swalMessage('Update failed', 'error');
              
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
  onSaveData(): void {
    this.isLoading = true;

    const object: TemporaryFindingRequestBodyDTO = {
      ...this.temporaryFindingForm.value,
      auditeeId: this.auditeeForm.value[0].auditeeId,
      proposeRecommendation: this.auditeeForm.value.map((item: { auditeeId: number, proposeRecommendation: string }) => item.proposeRecommendation)
    };
    this.temporaryFindingService
      .saveUpdateTemporaryFindingData(this.temporaryFindingUniqueId, object)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Successfully updated', 'success');
            this.router.navigate(['/audit-finding']);

            this.isLoading = false;
          },
          error: (_) => {
            this.messageUtil.swalMessage('Update failed', 'error');
            
            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }
}
