import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DropdownDTO } from 'src/app/core/dtos/dropdown.dto';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { HttpService, ResponseMaster } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { SummaryStatusRequestBodyDTO } from '../dtos/summary-status-request-body';

@Injectable({
  providedIn: 'root'
})
export class SummaryStatusService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getSummaryStatusData(): Observable<ObjectResultDTO<DropdownDTO>> {
    return this.get<ObjectResultDTO<DropdownDTO>>(
      environment.API_BASE_URL + '/summary-status'
    );
  }

  storeSummaryStatusData(requestBody: SummaryStatusRequestBodyDTO): Observable<ResponseMaster<'data', DropdownDTO>> {
    return this.post<ResponseMaster<'data', DropdownDTO>, SummaryStatusRequestBodyDTO>(
      environment.API_BASE_URL + '/summary-status/create',
      requestBody
    );
  }

  destroySummaryStatusData(id: string): Observable<any> {
    return this.delete(
      environment.API_BASE_URL + '/summary-status/delete',
      id
    );
  }

  updateSummaryStatusData(id: string, requestBody: SummaryStatusRequestBodyDTO): Observable<ResponseMaster<'data', DropdownDTO>> {
    return this.put<ResponseMaster<'data', DropdownDTO>, SummaryStatusRequestBodyDTO>(
      environment.API_BASE_URL + '/summary-status/update',
      id,
      requestBody
    );
  }
}
