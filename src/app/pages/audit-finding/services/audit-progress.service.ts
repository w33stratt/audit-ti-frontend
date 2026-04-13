import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { AuditProgressDTO } from '../dtos/audit-progress.dto';
import { PaginationNonDashoardDTO } from 'src/app/core/dtos/pagination-non-dashboard.dto';

@Injectable({
  providedIn: 'root'
})
export class AuditProgressService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getAuditProgressData(params: object): Observable<PaginationNonDashoardDTO<AuditProgressDTO>> {
    return this.get<PaginationNonDashoardDTO<AuditProgressDTO>>(
      environment.API_BASE_URL + '/findings/progress',
      params
    );
  }
}
