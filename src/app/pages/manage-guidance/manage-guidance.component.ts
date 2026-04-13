import { Component, OnDestroy, OnInit } from '@angular/core';
import { 
  faPlus,
  faXmark,
  faAngleRight,
  faEye,
  faTrash,
  faPencil
} from '@fortawesome/free-solid-svg-icons';
import { GuidanceDTO } from './dtos/guidance.dto';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil, tap } from 'rxjs';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { ManageGuidanceService } from './services/manage-guidance.service';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { MessageUtil } from 'src/app/core/utils/message.util';

@Component({
  selector: 'app-manage-guidance',
  templateUrl: './manage-guidance.component.html',
  styleUrls: ['./manage-guidance.component.css']
})
export class ManageGuidanceComponent implements OnInit, OnDestroy {

  faXmark = faXmark;
  faAngleRight = faAngleRight;
  faPlus = faPlus;
  faEye = faEye;
  faTrash = faTrash;
  faPencil = faPencil;

  private readonly unsubscribe$: Subject<void> = new Subject();

  guidanceData: Array<GuidanceDTO> = [];
  isLoading: boolean = false;
  guidanceForm: FormGroup = <FormGroup>{};
  messageUtil: MessageUtil = new MessageUtil;

  constructor(
    private readonly guidanceService: ManageGuidanceService,
    private readonly formBuilder: FormBuilder,
  ) { }

  ngOnInit(): void {
    this.createForm();
    this.initData();
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  initData(): void {
    this.getGuidanceData();
  }

  createForm(): void {
    this.guidanceForm = this.formBuilder.group({
      title: new FormControl<string>('', [Validators.required]),
    });
  }

  getGuidanceData(): void {
    this.isLoading = true;
    this.guidanceService
    .getGuidanceData()
    .pipe(
      tap({
        next: (val: ObjectResultDTO<GuidanceDTO>) => {
          this.guidanceData = val.data.item;
          this.isLoading = false;
        },
        error: (_) => {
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
  deleteGuidance(id: string): void {
    this.isLoading = true;

    this.guidanceService
      .destroyGuidanceData(id)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Successfully deleted', 'success');
            this.getGuidanceData();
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
}
