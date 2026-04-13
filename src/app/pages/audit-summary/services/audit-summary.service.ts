import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { HttpService, ResponseMaster } from 'src/app/core/services/http.service';
import { AuditSummaryDTO } from '../dtos/audit-summary.dto';
import { AuditSummaryDashboardDTO } from '../dtos/audit-summary-dashboard.dto';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { AuditSummaryRequestBodyDTO } from '../dtos/audit-summary-request-body.dto';
import { environment } from 'src/environments/environment.development';
import { AuditSummaryDetailDTO } from '../dtos/audit-summary-detail.dto';
import { ObjectDetailDTO } from 'src/app/core/dtos/object-detail.dto';
import { TemporaryFindingAuditeeDTO } from '../../audit-finding/dtos/temporary-finding-auditee.dto';
import { ReminderNotificationDTO } from 'src/app/core/dtos/reminder-notification.dto';

@Injectable({
  providedIn: 'root'
})
export class AuditSummaryService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getAuditSummaryData(params: object): Observable<PaginationDTO<AuditSummaryDTO, AuditSummaryDashboardDTO>> {
    return this.get<PaginationDTO<AuditSummaryDTO, AuditSummaryDashboardDTO>>(
      environment.API_BASE_URL + '/summaries',
      params
    );
  }

  storeAuditSummaryData(requestBody: AuditSummaryRequestBodyDTO): Observable<ResponseMaster<'data', AuditSummaryDTO>> {
    return this.post<ResponseMaster<'data', AuditSummaryDTO>, AuditSummaryRequestBodyDTO>(
      environment.API_BASE_URL + '/summaries/create',
      requestBody
    );
  }

  updateAuditSummaryData(id: string, requestBody: AuditSummaryRequestBodyDTO): Observable<ResponseMaster<'data', AuditSummaryDTO>> {
    return this.put<ResponseMaster<'data', AuditSummaryDTO>, AuditSummaryRequestBodyDTO>(
      environment.API_BASE_URL + '/summaries/update',
      id,
      requestBody
    );
  }

  destroyAuditSummaryData(id: string): Observable<any> {
    return this.delete(
      environment.API_BASE_URL + '/summaries/delete',
      id
    );
  }

  getAuditSummaryDataById(id: string): Observable<ObjectDetailDTO<AuditSummaryDetailDTO>> {
    return this.show<ObjectDetailDTO<AuditSummaryDetailDTO>>(
      environment.API_BASE_URL + '/summaries/find/' + id
    );
  }

  getSoeData(params: object): Observable<ObjectResultDTO<SoeDTO>> {
    return this.get<ObjectResultDTO<SoeDTO>>(
      environment.API_BASE_URL + '/summaries/team/find',
      params
    );
  }

  getDinasData(): Observable<ObjectResultDTO<TemporaryFindingAuditeeDTO>> {
    return this.get<ObjectResultDTO<TemporaryFindingAuditeeDTO>>(
      environment.API_BASE_URL + '/summaries/dinas'
    );
  }

  sendEmailNotificationAuditSummary(id: string): Observable<ReminderNotificationDTO> {
    return this.get<ReminderNotificationDTO>(
      environment.API_BASE_URL + '/summaries/notification/reminder/' + id
    );
  }
}
