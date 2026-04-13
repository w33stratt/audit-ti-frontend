import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { HttpService } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { AuditPlanDTO } from '../../audit-plan/dtos/audit-plan.dto';

@Injectable({
  providedIn: 'root'
})
export class AuditNumberService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getAuditNumberData(params: object | undefined): Observable<ObjectResultDTO<AuditPlanDTO>> {
    if (params) {
      return this.get<ObjectResultDTO<AuditPlanDTO>>(
        environment.API_BASE_URL + '/summaries/plans',
        params
      );
    }

    return this.get<ObjectResultDTO<AuditPlanDTO>>(
      environment.API_BASE_URL + '/summaries/plans'
    );
  }
}
