import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuditPlanRequestBody } from '../dtos/audit-plan-request-body.dto';
import { AuditPlanDTO } from '../dtos/audit-plan.dto';
import { PaginationDTO } from 'src/app/core/dtos/pagination.dto';
import { HttpService, ResponseMaster } from 'src/app/core/services/http.service';
import { HttpClient } from '@angular/common/http';
import { AuditPlanDashboardDTO } from '../dtos/audit-plan-dashboard.dto';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class AuditPlanService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getAuditPlanData(params: object): Observable<PaginationDTO<AuditPlanDTO, AuditPlanDashboardDTO>> {
    return this.get<PaginationDTO<AuditPlanDTO, AuditPlanDashboardDTO>>(
      environment.API_BASE_URL + '/plans',
      params
    );
  }

  storeAuditPlanData(requestBody: AuditPlanRequestBody): Observable<ResponseMaster<'data', AuditPlanDTO>> {
    return this.post<ResponseMaster<'data', AuditPlanDTO>, AuditPlanRequestBody>(
      environment.API_BASE_URL + '/plans/create',
      requestBody
    );
  }

  destroyAuditPlanData(id: string): Observable<any> {
    return this.delete(
      environment.API_BASE_URL + '/plans/delete',
      id
    );
  }

  updateAuditPlanData(id: string, requestBody: AuditPlanRequestBody): Observable<ResponseMaster<'data', AuditPlanDTO>> {
    return this.put<ResponseMaster<'data', AuditPlanDTO>, AuditPlanRequestBody>(
      environment.API_BASE_URL + '/plans/update',
      id,
      requestBody
    );
  }
}
