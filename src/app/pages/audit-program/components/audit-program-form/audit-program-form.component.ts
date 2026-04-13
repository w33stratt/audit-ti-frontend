import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { ExamineDTO } from '../../dtos/examine.dto';
import { AuditProgramExamineEnum } from '../../enums/audit-program-examine.enum';
import { ConclusionDTO } from '../../dtos/conclution.dto';
import { AuditProgramConclusionEnum } from '../../enums/audit-program-conclusion.enum';
import { StatusDTO } from '../../dtos/status.dto';
import { AuditProgramStatusEnum } from '../../enums/audit-program-status.enum';
import { Subject, takeUntil, tap } from 'rxjs';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { SummaryNumberDTO, TeamsDropdownDTO } from '../../dtos/summary-number.dto';
import { 
  faXmark,
  faAngleRight,
  faAngleLeft,
  faCircleCheck,
  faPlus,
  faMinus,
  faFloppyDisk
} from '@fortawesome/free-solid-svg-icons';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { AuditProgramService } from '../../services/audit-program.service';
import { Location } from '@angular/common';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { ObjectDetailDTO } from 'src/app/core/dtos/object-detail.dto';
import { AuditProgramDetailDTO, ExaminersProfil } from '../../dtos/audit-program-detail.dto';
import { ActivatedRoute, Router } from '@angular/router';
import { NotesDTO } from '../../dtos/notes.dto';
import { browserRefresh } from 'src/app/app.component';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { SummaryNumberService } from '../../services/summary-number.service';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { AuditProgramRequestBody } from '../../dtos/audit-program-request-body.dto';
import { ApprovalRequestBodyDTO } from 'src/app/core/dtos/approval-request-body.dto';
import { NotificationService } from 'src/app/core/services/notification.service';

@Component({
  selector: 'app-audit-program-form',
  templateUrl: './audit-program-form.component.html',
  styleUrls: ['./audit-program-form.component.css']
})
export class AuditProgramFormComponent implements OnInit, OnDestroy {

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

  auditProgramForm: FormGroup = <FormGroup>{};
  examinerForm!: FormArray<FormGroup>;
  summaryNumberList: Array<SummaryNumberDTO> = [];
  messageUtil: MessageUtil = new MessageUtil;
  isLoading: boolean = false;
  auditProgramDetailData: AuditProgramDetailDTO = <AuditProgramDetailDTO>{};
  notesData: Array<NotesDTO> = [];
  auditProgramUniqueId: string = '';
  role: string = '';
  userInfo: SoeDTO = <SoeDTO>{};
  isExaminerAssign: boolean = false;
  isRejectModalActive: boolean = false;
  reasonOfReject: FormControl = new FormControl<string>('', [Validators.required]);
  isAuditProgram: boolean = false;
  summaryId!: number;

  examineDropdown: Array<ExamineDTO> = [
    {
      key: 'SUBSTANSIF',
      value: AuditProgramExamineEnum.SUBSTANSIF
    },
    {
      key: 'TEST_OF_CONTROL',
      value: AuditProgramExamineEnum.TEST_OF_CONTROL
    }
  ];
  conclusionDropdown: Array<ConclusionDTO> = [
    {
      key: 'OPEN',
      value: AuditProgramConclusionEnum.OPEN
    },
    {
      key: 'SATISFACTORY',
      value: AuditProgramConclusionEnum.SATISFACTORY
    },
    {
      key: 'UNSATISFACTORY',
      value: AuditProgramConclusionEnum.UNSATISFACTORY
    }
  ];
  statusDropdown: Array<StatusDTO> = [
    {
      key: 'OPEN',
      value: AuditProgramStatusEnum.OPEN
    },
    {
      key: 'TESTED',
      value: AuditProgramStatusEnum.TESTED
    }
  ];
  memberDropdown: Array<TeamsDropdownDTO> = [];

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly summaryNumberService: SummaryNumberService,
    private readonly location: Location,
    private readonly router: Router,
    private readonly route: ActivatedRoute,
    private readonly auditProgramService: AuditProgramService,
    private readonly localStorageService: LocalStorageService,
    private readonly notificationService: NotificationService,
  ) {
    const auditProgramUniqueId = this.route.snapshot.paramMap.get('uniqueId') as string;
    const label = this.route.snapshot.data['breadcrumb'].label;

    this.auditProgramUniqueId = auditProgramUniqueId;
    this.isAuditProgram = label.includes('Audit Program');
  }

  ngOnInit(): void {
    this.createForm();
    if (browserRefresh) {
      this.location.back();
    } else {
      this.initData();

      this.auditProgramForm.controls['summaryId'].valueChanges.subscribe((val: number) => {
        if (val) {
          const object = this.summaryNumberList.find((item : SummaryNumberDTO) => item.id === val) as SummaryNumberDTO;
          if (object) {
            this.memberDropdown = object.teams
          } else {
            this.summaryId = val;
          };
        }
      });
    }
  }

  initData(): void {
    this.getRoleFromLocalStorage();
    this.getUserDataFromLocalStorage();

    this.getAuditProgramById()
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
    this.auditProgramForm = this.formBuilder.group({
      summaryId: new FormControl<number | null>(null, [Validators.required]),
      number: new FormControl<number | null>(null, [Validators.required]),
      title: new FormControl<string>('', [Validators.required]),
      description: new FormControl<string>(''),
      testResult: new FormControl<string>(''),
      plan: new FormControl<number | null>(null, [Validators.required]),
      actual: new FormControl<number | null>(null),
      examineType: new FormControl<keyof typeof AuditProgramExamineEnum | null>(null, [Validators.required]),
      conclusion: new FormControl<keyof typeof AuditProgramConclusionEnum | null>(null, [Validators.required]),
      status: new FormControl<keyof typeof AuditProgramStatusEnum | null>(null, [Validators.required]),
    });
    this.examinerForm = this.formBuilder.array<FormGroup>([], Validators.required);
  }

  getAuditProgramById(): void {
    this.isLoading = true;

    this.auditProgramService
      .getAuditProgramDataById(this.auditProgramUniqueId)
      .pipe(
        tap({
          next: (val: ObjectDetailDTO<AuditProgramDetailDTO>) => {
            this.auditProgramDetailData = val.data.item;

            if (this.isEnable && this.role === 'LEADER') {
              this.getSummaryNumberData({
                myProject: this.userInfo.personalNumber
              });
            } else {
              this.getSummaryNumberData({
                foreignKeyId: this.auditProgramDetailData.summaryId
              });
            }

            this.notesData = this.auditProgramDetailData.notes
            this.auditProgramForm.patchValue({
              ...this.auditProgramDetailData
            });

            // Cek examiner assign
            this.isExaminerAssign = this.auditProgramDetailData.examiner.includes(this.userInfo.personalNumber);

            this.examinerForm.clear();
            this.auditProgramDetailData.examinersProfil.map((item: ExaminersProfil) => {
              const form = this.formBuilder.group({ personalNumber: new FormControl<string>(item.personalNum, [Validators.required]) });
              this.examinerForm.push(form);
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

  getSummaryNumberData(params?: object): void {
    this.summaryNumberService
      .getSummaryNumberData(params)
      .pipe(
        tap({
          next: (val: ObjectResultDTO<SummaryNumberDTO>) => {
            this.summaryNumberList = val.data.item;

            if (this.summaryId) {
              const object = this.summaryNumberList.find((item : SummaryNumberDTO) => item.id === this.summaryId) as SummaryNumberDTO;
              if (object) this.memberDropdown = object.teams;
            }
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

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  onSubmitData(): void {
    this.isLoading = true;

    let object: AuditProgramRequestBody = {
      ...this.auditProgramForm.value,
      examiner: this.examinerForm.value.map((item: { personalNumber: string }) => item.personalNumber)
    };
    if (this.auditProgramDetailData.approvalStatus === 'WAITING_OF_TESTING') {
      object.role = this.role;
    }
    this.auditProgramService
      .updateAuditProgramData(this.auditProgramUniqueId, object)
      .pipe(
        tap({
          next: async (val: ObjectDetailDTO<any>) => {
            let targetNotification: Array<string> = [];

            if (this.role === 'LEADER') {
              targetNotification = [this.auditProgramDetailData.supervisor.personalNumber];
            } else if (this.role === 'MEMBER') {
              targetNotification = [this.auditProgramDetailData.createdBy];
            }
            
            const personTargetNotification: Array<string> = targetNotification;

            await this.notificationService.postNotifications({
              message: this.userInfo.personalName + ' (' + this.role + ') has updated Audit ' + (this.role === 'MEMBER' ? 'Testing' : 'Program') + ' with title ' + val.data.item.title,
              data: personTargetNotification,
              id: this.auditProgramUniqueId,
              userInfo: this.userInfo,
              role: this.role,
              path: this.role === 'MEMBER' ? '/audit-testing/detail' : '/audit-program/detail'
            });

            this.messageUtil.swalMessage('Update data successfully', 'success');
            this.isAuditProgram ? this.router.navigate(['/audit-program']) : this.router.navigate(['/audit-testing']);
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

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to save this data?',
    icon: 'question',
  })
  onSaveData(): void {
    this.isLoading = true;

    let object: AuditProgramRequestBody = {
      ...this.auditProgramForm.value,
      examiner: this.examinerForm.value.map((item: { personalNumber: string }) => item.personalNumber)
    };
    this.auditProgramService
      .saveAuditProgramData(this.auditProgramUniqueId, object)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Save data successfully', 'success');
            this.isAuditProgram ? this.router.navigate(['/audit-program']) : this.router.navigate(['/audit-testing']);
          },
          error: (_) => {
            this.messageUtil.swalMessage('Save data failed', 'error');

            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  closeEditAudit(): void {
    this.location.back();
  }

  examinerBtnAction(index: number): void {
    if (this.examinerForm.length < this.memberDropdown.length && this.examinerForm.length < 3) {
      if (index === 0) {
        const form = this.formBuilder.group({ personalNumber: new FormControl<string>('', [Validators.required]) });
        this.examinerForm.push(form);
      } else {
        this.examinerForm.removeAt(index);
      }
    } else {
      if (index !== 0) {
        this.examinerForm.removeAt(index);
      }
    }
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to approve this data?',
    icon: 'question',
  })
  approveProgram(): void {
    this.isLoading = true;

    const object: ApprovalRequestBodyDTO = {
      roleUser: this.role,
      approvalStatus: 'Approved'
    };

    this.auditProgramService
      .updateApprovalAuditProgram(this.auditProgramUniqueId, object)
      .pipe(
        tap({
          next: async (val: ObjectDetailDTO<any>) => {
            let targetNotification: Array<string> = [];

            if (this.role === 'SUPERVISOR') {
              targetNotification = [this.auditProgramDetailData.cae.personalNumber];
            } else if (this.role === 'CAE' || this.role === 'LEADER') {
              targetNotification = this.auditProgramDetailData.examiner;
            }
            
            const personTargetNotification: Array<string> = targetNotification;

            await this.notificationService.postNotifications({
              message: this.userInfo.personalName + ' (' + this.role + ') has approved Audit ' + (this.role === 'LEADER' ? 'Testing' : 'Program') + ' with title ' + val.data.item.title,
              data: personTargetNotification,
              id: this.auditProgramUniqueId,
              userInfo: this.userInfo,
              role: this.role,
              path: '/audit-program/detail'
            });

            this.messageUtil.swalMessage('Approve data successfully', 'success');
            this.isAuditProgram ? this.router.navigate(['/audit-program']) : this.router.navigate(['/audit-testing']);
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

  showRejectModal(): void {
    this.reasonOfReject.reset();
    this.isRejectModalActive = true;
  }

  closeRejectModal(): void {
    this.isRejectModalActive = false;
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to reject this data?',
    icon: 'question',
  })
  rejectProgram(): void {
    this.isLoading = true;

    const object: ApprovalRequestBodyDTO = {
      roleUser: this.role,
      approvalStatus: 'Rejected',
      reason: this.reasonOfReject.value
    };

    this.auditProgramService
      .updateApprovalAuditProgram(this.auditProgramUniqueId, object)
      .pipe(
        tap({
          next: async (val: ObjectDetailDTO<any>) => {
            let targetNotification: Array<string> = [];

            if (this.role === 'SUPERVISOR') {
              targetNotification = [this.auditProgramDetailData.createdBy];
            } else if (this.role === 'CAE') {
              targetNotification = [this.auditProgramDetailData.supervisor.personalNumber];
            } else if (this.role === 'LEADER') {
              targetNotification = this.auditProgramDetailData.examiner;
            }
            
            const personTargetNotification: Array<string> = targetNotification;

            await this.notificationService.postNotifications({
              message: this.userInfo.personalName + ' (' + this.role + ') has rejected Audit ' + (this.role === 'LEADER' ? 'Testing' : 'Program') + ' with title ' + val.data.item.title,
              data: personTargetNotification,
              id: this.auditProgramUniqueId,
              userInfo: this.userInfo,
              role: this.role,
              path: this.role === 'LEADER' ? '/audit-testing/detail' : '/audit-program/detail'
            });

            this.messageUtil.swalMessage('Reject data successfully', 'success');
            this.isAuditProgram ? this.router.navigate(['/audit-program']) : this.router.navigate(['/audit-testing']);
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
}
