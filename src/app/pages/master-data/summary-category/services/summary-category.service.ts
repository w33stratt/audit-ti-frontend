import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DropdownDTO } from 'src/app/core/dtos/dropdown.dto';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { HttpService, ResponseMaster } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { SummaryCategoryRequestBodyDTO } from '../dtos/summary-category-request-body.dto';

@Injectable({
  providedIn: 'root'
})
export class SummaryCategoryService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getSummaryCategoryData(): Observable<ObjectResultDTO<DropdownDTO>> {
    return this.get<ObjectResultDTO<DropdownDTO>>(
      environment.API_BASE_URL + '/summary-category'
    );
  }

  storeSummaryCategoryData(requestBody: SummaryCategoryRequestBodyDTO): Observable<ResponseMaster<'data', DropdownDTO>> {
    return this.post<ResponseMaster<'data', DropdownDTO>, SummaryCategoryRequestBodyDTO>(
      environment.API_BASE_URL + '/summary-category/create',
      requestBody
    );
  }

  destroySummaryCategoryData(id: string): Observable<any> {
    return this.delete(
      environment.API_BASE_URL + '/summary-category/delete',
      id
    );
  }

  updateSummaryCategoryData(id: string, requestBody: SummaryCategoryRequestBodyDTO): Observable<ResponseMaster<'data', DropdownDTO>> {
    return this.put<ResponseMaster<'data', DropdownDTO>, SummaryCategoryRequestBodyDTO>(
      environment.API_BASE_URL + '/summary-category/update',
      id,
      requestBody
    );
  }
}
