import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { HttpService, ResponseMaster } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { AuditFindingDTO } from '../dtos/audit-finding.dto';
import { AuditFindingDashboardDTO } from '../dtos/audit-finding-dashboard.dto';
import { AuditFindingRequestBodyDTO } from '../dtos/audit-finding-request-body.dto';
import { ObjectDetailDTO } from 'src/app/core/dtos/object-detail.dto';
import { ApprovalRequestBodyDTO } from 'src/app/core/dtos/approval-request-body.dto';
import { ReminderNotificationDTO } from 'src/app/core/dtos/reminder-notification.dto';

@Injectable({
  providedIn: 'root'
})
export class AuditFindingService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getAuditFindingData(params: object): Observable<PaginationDTO<AuditFindingDTO, AuditFindingDashboardDTO>> {
    return this.get<PaginationDTO<AuditFindingDTO, AuditFindingDashboardDTO>>(
      environment.API_BASE_URL + '/findings',
      params
    );
  }

  storeAuditFindingData(requestBody: AuditFindingRequestBodyDTO): Observable<ResponseMaster<'data', AuditFindingDTO>> {
    return this.post<ResponseMaster<'data', AuditFindingDTO>, AuditFindingRequestBodyDTO>(
      environment.API_BASE_URL + '/findings/create',
      requestBody
    );
  }

  updateAuditFindingData(id: string, requestBody: AuditFindingRequestBodyDTO): Observable<ObjectDetailDTO<any>> {
    return this.put<ObjectDetailDTO<any>, AuditFindingRequestBodyDTO>(
      environment.API_BASE_URL + '/findings/update',
      id,
      requestBody
    );
  }

  destroyAuditFindingData(id: string): Observable<any> {
    return this.delete(
      environment.API_BASE_URL + '/findings/delete',
      id
    );
  }

  getAuditFindingDataById(id: string): Observable<ObjectDetailDTO<AuditFindingDTO>> {
    return this.show<ObjectDetailDTO<AuditFindingDTO>>(
      environment.API_BASE_URL + '/findings/find/' + id
    );
  }

  updateApprovalAuditFinding(id: string, requestBody: ApprovalRequestBodyDTO): Observable<ObjectDetailDTO<any>> {
    return this.put<ObjectDetailDTO<any>, ApprovalRequestBodyDTO>(
      environment.API_BASE_URL + '/findings/update/approval',
      id,
      requestBody
    );
  }

  sendEmailNotificationAuditFinding(id: string): Observable<ReminderNotificationDTO> {
    return this.get<ReminderNotificationDTO>(
      environment.API_BASE_URL + '/findings/notification/reminder/' + id
    );
  }

  sendEmailNotificationAuditFindingRecommendation(id: string): Observable<ReminderNotificationDTO> {
    return this.get<ReminderNotificationDTO>(
      environment.API_BASE_URL + '/findings/notification/recommendation/reminder/' + id
    );
  }
}
