import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { NotesDTO } from '../../dtos/notes.dto';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { 
  faPencil,
  faTrash
} from '@fortawesome/free-solid-svg-icons';
import { ActionTypeEnum } from 'src/app/core/enums/action-type.enum';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { NotesService } from '../../services/notes.service';
import { Subject, takeUntil, tap } from 'rxjs';
import { NotesInsertBodyDTO } from '../../dtos/notes-insert-body.dto';

type ActionTypeKey = keyof typeof ActionTypeEnum;

@Component({
  selector: 'app-notes',
  templateUrl: './notes.component.html',
  styleUrls: ['./notes.component.css']
})
export class NotesComponent implements OnInit, OnChanges {

  @Input() isEnable: boolean = true;
  @Input() isAuditProgram: boolean = true;
  @Input() auditProgramId!: number;
  @Input() notesData: Array<NotesDTO> = [];

  @Output() getDataEvent: EventEmitter<string> = new EventEmitter();

  faTrash = faTrash;
  faPencil = faPencil;

  private readonly unsubscribe$: Subject<void> = new Subject();
  private readonly localStorageService: LocalStorageService;

  userInfo: SoeDTO = <SoeDTO>{};
  messageUtil: MessageUtil = new MessageUtil;
  noteForm: FormControl = new FormControl<string>('', [Validators.required]);
  noteList: Array<NotesDTO> = [];
  actionType: ActionTypeKey | undefined;
  selectedNotes: NotesDTO = <NotesDTO>{};
  isLoading: boolean = false;
  role: string = '';

  constructor(
    private readonly notesService: NotesService,
  ) {
    this.localStorageService = new LocalStorageService()
  }

  ngOnInit(): void {
    this.initData();
  }

  initData(): void {
    this.getUserInfoFromLocalStorage();
    this.getRoleFromLocalStorage();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['notesData'] &&
      changes['notesData']?.previousValue !== changes['notesData']?.currentValue
    ) {
      this.noteList = this.notesData;
    }
  }

  getRoleFromLocalStorage(): void {
    const roleResult: any = { ...this.localStorageService.getData(LocalServiceConst.ROLE) };
    this.role = roleResult.result.toUpperCase();
  }

  getUserInfoFromLocalStorage(): void {
    const userInfoResult: any = { ...this.localStorageService.getData(LocalServiceConst.USER_INFO) };
    this.userInfo = JSON.parse(userInfoResult?.result);
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  addNotes(): void {
    this.isLoading = true;

    const objectBody: NotesInsertBodyDTO = {
      programId: this.auditProgramId,
      personalNum: this.userInfo.personalNumber,
      message: this.noteForm.value
    };

    this.notesService
      .storeNotesData(objectBody)
      .pipe(
        tap({
          next: (_) => {
            this.isLoading = false;

            this.messageUtil.swalMessage('Successfully created', 'success');
            this.noteForm.reset();
            this.getDataEvent.emit();
          },
          error: (_) => {
            this.messageUtil.swalMessage('Create failed', 'error');

            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  editNotes(idx: number, item: NotesDTO): void {
    this.selectedNotes = item;
    this.actionType = 'Edit';
    this.noteForm.patchValue(this.noteList[idx].message);
  }

  cancelNotes(): void {
    this.actionType = undefined;
    this.noteForm.reset();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to update this data?',
    icon: 'question',
  })
  updateNotes(): void {
    const objectBody: NotesInsertBodyDTO = {
      programId: this.auditProgramId,
      personalNum: this.userInfo.personalNumber,
      message: this.noteForm.value
    };

    this.notesService
      .updateNotesData(this.selectedNotes.uniqueId, objectBody)
      .pipe(
        tap({
          next: (_) => {
            this.isLoading = false;

            this.messageUtil.swalMessage('Successfully updated', 'success');
            this.noteForm.reset();
            this.actionType = undefined;
            this.getDataEvent.emit();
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
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteNotes(id: string): void {
    this.notesService
      .destroyNotesData(id)
      .pipe(
        tap({
          next: (_) => {
            this.isLoading = false;

            this.messageUtil.swalMessage('Successfully deleted', 'success');
            this.getDataEvent.emit();
          },
          error: (_) => {
            this.messageUtil.swalMessage('Deleted failed', 'error');

            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }
}
