import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { HttpService, ResponseMaster } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { TemporaryFindingDTO } from '../dtos/temporary-finding.dto';
import { TemporaryFindingDashboardDTO } from '../dtos/temporary-finding-dashboard.dto';
import { TemporaryFindingRequestBodyDTO } from '../dtos/temporary-finding-request-body.dto';
import { ApprovalRequestBodyDTO } from 'src/app/core/dtos/approval-request-body.dto';
import { ObjectDetailDTO } from 'src/app/core/dtos/object-detail.dto';
import { TemporaryFindingDetailDTO } from '../dtos/temporary-finding-detail.dto';
import { ReminderNotificationDTO } from 'src/app/core/dtos/reminder-notification.dto';

@Injectable({
  providedIn: 'root'
})
export class TemporaryFindingService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getTemporaryFindingData(params: object): Observable<PaginationDTO<TemporaryFindingDTO, TemporaryFindingDashboardDTO>> {
    return this.get<PaginationDTO<TemporaryFindingDTO, TemporaryFindingDashboardDTO>>(
      environment.API_BASE_URL + '/temporary-findings',
      params
    );
  }

  getTemporaryFindingDataById(id: string): Observable<ObjectDetailDTO<TemporaryFindingDetailDTO>> {
    return this.show<ObjectDetailDTO<TemporaryFindingDetailDTO>>(
      environment.API_BASE_URL + '/temporary-findings/find/' + id
    );
  }

  storeTemporaryFindingData(requestBody: TemporaryFindingRequestBodyDTO): Observable<ResponseMaster<'data', Array<TemporaryFindingDTO>>> {
    return this.post<ResponseMaster<'data', Array<TemporaryFindingDTO>>, TemporaryFindingRequestBodyDTO>(
      environment.API_BASE_URL + '/temporary-findings/create',
      requestBody
    );
  }

  saveStoreTemporaryFindingData(requestBody: TemporaryFindingRequestBodyDTO): Observable<ResponseMaster<'data', TemporaryFindingDTO>> {
    return this.post<ResponseMaster<'data', TemporaryFindingDTO>, TemporaryFindingRequestBodyDTO>(
      environment.API_BASE_URL + '/temporary-findings/create/save',
      requestBody
    );
  }

  destroyTemporaryFindingData(id: string): Observable<any> {
    return this.delete(
      environment.API_BASE_URL + '/temporary-findings/delete',
      id
    );
  }

  updateTemporaryFindingData(id: string, requestBody: TemporaryFindingRequestBodyDTO): Observable<ObjectDetailDTO<any>> {
    return this.put<ObjectDetailDTO<any>, TemporaryFindingRequestBodyDTO>(
      environment.API_BASE_URL + '/temporary-findings/update',
      id,
      requestBody
    );
  }

  saveUpdateTemporaryFindingData(id: string, requestBody: TemporaryFindingRequestBodyDTO): Observable<ResponseMaster<'data', TemporaryFindingDTO>> {
    return this.put<ResponseMaster<'data', TemporaryFindingDTO>, TemporaryFindingRequestBodyDTO>(
      environment.API_BASE_URL + '/temporary-findings/update/save',
      id,
      requestBody
    );
  }

  updateApprovalTemporaryFinding(id: string, requestBody: ApprovalRequestBodyDTO): Observable<ObjectDetailDTO<any>> {
    return this.put<ObjectDetailDTO<any>, ApprovalRequestBodyDTO>(
      environment.API_BASE_URL + '/temporary-findings/update/approval',
      id,
      requestBody
    );
  }

  sendEmailNotificationTemporaryFinding(id: string): Observable<ReminderNotificationDTO> {
    return this.get<ReminderNotificationDTO>(
      environment.API_BASE_URL + '/temporary-findings/notification/reminder/' + id
    );
  }
}
