import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { HttpService } from 'src/app/core/services/http.service';
import { AuditFindingTemporaryDTO } from '../dtos/audit-finding-temporary.dto';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class AuditFindingTemporaryService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getAuditFindingTemporaryData(params?: object): Observable<ObjectResultDTO<AuditFindingTemporaryDTO>> {
    if (params) {
      return this.get<ObjectResultDTO<AuditFindingTemporaryDTO>>(
        environment.API_BASE_URL + '/findings/temporary-finding',
        params
      );
    }

    return this.get<ObjectResultDTO<AuditFindingTemporaryDTO>>(
      environment.API_BASE_URL + '/findings/temporary-finding'
    );
  }
}
