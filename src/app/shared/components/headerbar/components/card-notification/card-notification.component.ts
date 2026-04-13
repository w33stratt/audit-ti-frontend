import { Component, EventEmitter, Input, OnChanges, OnDestroy, Output, SimpleChanges } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, takeUntil, tap } from 'rxjs';
import { NotificationRequestBodyDTO } from 'src/app/core/dtos/notification-request-body.dto';
import { NotificationDTO } from 'src/app/core/dtos/notification.dto';
import { NotificationService } from 'src/app/core/services/notification.service';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { AuditFindingService } from 'src/app/pages/audit-finding/services/audit-finding.service';
import { TemporaryFindingService } from 'src/app/pages/audit-finding/services/temporary-finding.service';
import { AuditProgramService } from 'src/app/pages/audit-program/services/audit-program.service';
import { AuditSummaryService } from 'src/app/pages/audit-summary/services/audit-summary.service';

@Component({
  selector: 'app-card-notification',
  templateUrl: './card-notification.component.html',
  styleUrls: ['./card-notification.component.css']
})
export class CardNotificationComponent implements OnDestroy, OnChanges {
  @Input() data: NotificationDTO = <NotificationDTO>{};

  @Output() onCheckCurrentRouteEvent: EventEmitter<void> = new EventEmitter<void>();
  @Output() onCheckEmptyDataEvent: EventEmitter<void> = new EventEmitter<void>();

  cardAvatar: string = '';
  messageUtil: MessageUtil = new MessageUtil;

  private readonly unsubscribe$: Subject<void> = new Subject();

  constructor(
    private readonly router: Router,
    private readonly notificationService: NotificationService,
    private readonly auditSummaryService: AuditSummaryService,
    private readonly auditProgramService: AuditProgramService,
    private readonly temporaryFindingService: TemporaryFindingService,
    private readonly auditFindingService: AuditFindingService,
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['data'] &&
      changes['data']?.previousValue != changes['data']?.currentValue!
    ) {
      this.cardAvatar = 'https://talentlead.gmf-aeroasia.co.id/images/avatar/' + this.data.content.fromNumber! + '.jpg'
    }
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  viewNotification(): void {
    const uniqueId = this.data.content.requestProjectId;
    const currentRoute = this.router.url as string;
    const destination = this.data.content.toName + '/' + this.data.content.requestProjectId as string;

    if (currentRoute ===  destination) {
      this.onCheckCurrentRouteEvent.emit();
    } else {
      if (this.data.content.toName === '/audit-summary/detail') {
        this.auditSummaryService
          .getAuditSummaryDataById(uniqueId)
          .pipe(
            tap({
              next: (_) => {
                this.updateNotification(destination);
              },
              error: (_) => {
                this.messageUtil.swalMessage('Data is not found!', 'error');
                this.onCheckEmptyDataEvent.emit();
              }
            }),
            takeUntil(this.unsubscribe$)
          )
          .subscribe()
      } else if (this.data.content.toName === '/audit-program/detail' || this.data.content.toName === '/audit-testing/detail') {
        this.auditProgramService
          .getAuditProgramDataById(uniqueId)
          .pipe(
            tap({
              next: (_) => {
                this.updateNotification(destination);
              },
              error: (_) => {
                this.messageUtil.swalMessage('Data is not found!', 'error');
                this.onCheckEmptyDataEvent.emit();
              }
            }),
            takeUntil(this.unsubscribe$)
          )
          .subscribe()
      } else if (this.data.content.toName === '/audit-finding/detail-temporary') {
        this.temporaryFindingService
          .getTemporaryFindingDataById(uniqueId)
          .pipe(
            tap({
              next: (_) => {
                this.updateNotification(destination);
              },
              error: (_) => {
                this.messageUtil.swalMessage('Data is not found!', 'error');
                this.onCheckEmptyDataEvent.emit();
              }
            }),
            takeUntil(this.unsubscribe$)
          )
          .subscribe()
      } else if (this.data.content.toName === '/audit-finding/detail-finding') {
        this.auditFindingService
          .getAuditFindingDataById(uniqueId)
          .pipe(
            tap({
              next: (_) => {
                this.updateNotification(destination);
              },
              error: (_) => {
                this.messageUtil.swalMessage('Data is not found!', 'error');
                this.onCheckEmptyDataEvent.emit();
              }
            }),
            takeUntil(this.unsubscribe$)
          )
          .subscribe()
      } else {
        this.updateNotification(destination);
        this.messageUtil.swalMessage('This is notification for development!', 'error');
      }
    }
  }

  updateNotification(destination: string): void {
    if (this.data.content.isViewed) {
      this.router.navigate([destination]);
    } else {
      const object: NotificationRequestBodyDTO = {
        ...this.data.content,
        isViewed: true
      };
      this.notificationService
        .updateNotificationData(object, this.data.uniqueId)
        .pipe(
          tap({
            next: (_) => {
              this.router.navigate([destination]);
            },
            error: (_) => {
              this.messageUtil.swalMessage('View notification error', 'error');
            }
          }),
          takeUntil(this.unsubscribe$)
        )
        .subscribe();
    }
  }
}
