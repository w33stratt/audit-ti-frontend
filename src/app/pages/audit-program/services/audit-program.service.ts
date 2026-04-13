import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { HttpService, ResponseMaster } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { AuditProgramDTO } from '../dtos/audit-program.dto';
import { AuditProgramDashboardDTO } from '../dtos/audit-program-dashboard.dto';
import { ObjectDetailDTO } from 'src/app/core/dtos/object-detail.dto';
import { AuditProgramDetailDTO } from '../dtos/audit-program-detail.dto';
import { AuditProgramRequestBody } from '../dtos/audit-program-request-body.dto';
import { ApprovalRequestBodyDTO } from 'src/app/core/dtos/approval-request-body.dto';
import { ReminderNotificationDTO } from 'src/app/core/dtos/reminder-notification.dto';

@Injectable({
  providedIn: 'root'
})
export class AuditProgramService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getAuditProgramData(params: object): Observable<PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>> {
    return this.get<PaginationDTO<AuditProgramDTO, AuditProgramDashboardDTO>>(
      environment.API_BASE_URL + '/programs',
      params
    );
  }

  getAuditProgramDataById(id: string): Observable<ObjectDetailDTO<AuditProgramDetailDTO>> {
    return this.show<ObjectDetailDTO<AuditProgramDetailDTO>>(
      environment.API_BASE_URL + '/programs/find/' + id
    );
  }

  storeAuditProgramData(requestBody: AuditProgramRequestBody): Observable<ResponseMaster<'data', AuditProgramDTO>> {
    return this.post<ResponseMaster<'data', AuditProgramDTO>, AuditProgramRequestBody>(
      environment.API_BASE_URL + '/programs/create',
      requestBody
    );
  }

  updateAuditProgramData(id: string, requestBody: AuditProgramRequestBody): Observable<ObjectDetailDTO<any>> {
    return this.put<ObjectDetailDTO<any>, AuditProgramRequestBody>(
      environment.API_BASE_URL + '/programs/update',
      id,
      requestBody
    );
  }

  saveAuditProgramData(id: string, requestBody: AuditProgramRequestBody): Observable<ResponseMaster<'data', AuditProgramDTO>> {
    return this.put<ResponseMaster<'data', AuditProgramDTO>, AuditProgramRequestBody>(
      environment.API_BASE_URL + '/programs/update/save',
      id,
      requestBody
    );
  }

  destroyAuditProgramData(id: string): Observable<any> {
    return this.delete(
      environment.API_BASE_URL + '/programs/delete',
      id
    );
  }

  updateApprovalAuditProgram(id: string, requestBody: ApprovalRequestBodyDTO): Observable<ObjectDetailDTO<any>> {
    return this.put<ObjectDetailDTO<any>, ApprovalRequestBodyDTO>(
      environment.API_BASE_URL + '/programs/update/approval',
      id,
      requestBody
    );
  }

  sendEmailNotificationAuditProgram(id: string): Observable<ReminderNotificationDTO> {
    return this.get<ReminderNotificationDTO>(
      environment.API_BASE_URL + '/programs/notification/reminder/' + id
    );
  }
}
