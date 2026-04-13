import { Component, OnDestroy, OnInit } from '@angular/core';
import { 
  faMagnifyingGlass,
  faFileCircleQuestion,
  faForward
} from '@fortawesome/free-solid-svg-icons';
import { Store } from '@ngrx/store';
import { Subject, takeUntil, tap } from 'rxjs';
import { ActiveTabsDTO } from 'src/app/core/dtos/active-tabs.dto';
import { AppStateDTO } from 'src/app/core/dtos/app-state.dto';
import { TemporaryFindingListFeatureState } from 'src/app/shared/store/features/temporary-finding-list.feature';
import { TemporaryFindingDashboardDTO } from './dtos/temporary-finding-dashboard.dto';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorDTO } from 'src/app/core/dtos/error.dto';
import { ProgramClassificationService } from '../master-data/program-classification/services/program-classification.service';
import { ChartDTO } from 'src/app/core/dtos/chart.dto';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { AuditFindingListFeatureState } from 'src/app/shared/store/features/audit-finding-list.feature';

@Component({
  selector: 'app-audit-finding',
  templateUrl: './audit-finding.component.html',
  styleUrls: ['./audit-finding.component.css']
})
export class AuditFindingComponent implements OnInit, OnDestroy {

  faMagnifyingGlass = faMagnifyingGlass;
  faFileCircleQuestion = faFileCircleQuestion;
  faForward = faForward;

  private readonly unsubscribe$: Subject<void> = new Subject();

  messageUtil: MessageUtil = new MessageUtil;
  activeTabs: ActiveTabsDTO = <ActiveTabsDTO>{};
  auditFindingDashboard: TemporaryFindingDashboardDTO = <TemporaryFindingDashboardDTO>{};
  classificationDashboard: Array<ChartDTO> = [];
  role: string = '';

  constructor(
    private readonly store: Store<AppStateDTO>,
    private readonly programClassificationService: ProgramClassificationService,
    private readonly localStorageService: LocalStorageService,
  ) {}

  ngOnInit(): void {
    this.initData();
    !(this.role === 'AUDITEE' || this.role === 'DT') ? this.setActiveTabs('daftarTemuanSementara') : this.setActiveTabs('auditFinding');
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  initData(): void {
    this.getRoleFromLocalStorage();
    this.getClassificationDashboard();

    if (this.role === 'AUDITEE' || this.role === 'DT') {
      this.store
        .select('finding')
        .pipe(
          tap((val: AuditFindingListFeatureState) => {
            this.auditFindingDashboard = val.auditFindingListPaginated.data.dashboard;
          }),
          takeUntil(this.unsubscribe$)
        )
        .subscribe();
    } else {
      this.store
        .select('temporary')
        .pipe(
          tap((val: TemporaryFindingListFeatureState) => {
            this.auditFindingDashboard = val.temporaryFindingListPaginated.data.dashboard;
          }),
          takeUntil(this.unsubscribe$)
        )
        .subscribe();
    }
  }

  getRoleFromLocalStorage(): void {
    const roleResult: any = { ...this.localStorageService.getData(LocalServiceConst.ROLE) };
    this.role = roleResult?.result.toUpperCase();
  }

  getClassificationDashboard(): void {
    this.programClassificationService
      .getClassificationDashboard()
      .pipe(
        tap({
          next: (val: ObjectResultDTO<ChartDTO>) => {
            this.classificationDashboard = val.data.item;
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

  setActiveTabs(tabName: string): void {
    Object.keys(this.activeTabs).forEach((key: string) => this.activeTabs[key] = false);
    this.activeTabs[tabName] = true;
  }
}
