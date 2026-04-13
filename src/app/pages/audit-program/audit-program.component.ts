import { Component, OnDestroy, OnInit } from '@angular/core';
import { 
  faBorderAll,
  faClipboardCheck
} from '@fortawesome/free-solid-svg-icons';
import { ActiveTabsDTO } from '../../core/dtos/active-tabs.dto';
import { Subject, takeUntil, tap } from 'rxjs';
import { AuditProgramDashboardDTO } from './dtos/audit-program-dashboard.dto';
import { Store } from '@ngrx/store';
import { AppStateDTO } from 'src/app/core/dtos/app-state.dto';
import { AuditProgramListFeatureState } from 'src/app/shared/store/features/audit-program-list.feature';

@Component({
  selector: 'app-audit-program',
  templateUrl: './audit-program.component.html',
  styleUrls: ['./audit-program.component.css']
})
export class AuditProgramComponent implements OnInit, OnDestroy {

  faBorderAll = faBorderAll;
  faClipboardCheck = faClipboardCheck;

  private readonly unsubscribe$: Subject<void> = new Subject();

  activeTabs: ActiveTabsDTO = <ActiveTabsDTO>{};
  auditProgramDashboard: AuditProgramDashboardDTO = <AuditProgramDashboardDTO>{};

  constructor(
    private readonly store: Store<AppStateDTO>,
  ) { }

  ngOnInit(): void {
    this.initData();
    this.setActiveTabs('all');
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  initData(): void {
    this.store
      .select('program')
      .pipe(
        tap((val: AuditProgramListFeatureState) => {
          this.auditProgramDashboard = val.auditProgramListPaginated.data.dashboard;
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
