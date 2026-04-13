import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService, ResponseMaster } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { GuidanceDTO } from '../dtos/guidance.dto';
import { GuidanceInsertBodyDTO } from '../dtos/guidance-insert-body.dto';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { ObjectDetailDTO } from 'src/app/core/dtos/object-detail.dto';
import { GuidanceUpdateBodyDTO } from '../dtos/guidance-update-body.dto';

@Injectable({
  providedIn: 'root'
})
export class ManageGuidanceService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getGuidanceData(): Observable<ObjectResultDTO<GuidanceDTO>> {
    return this.get<ObjectResultDTO<GuidanceDTO>>(
      environment.API_BASE_URL + '/guidance'
    );
  }

  getGuidanceDataById(id: string): Observable<ObjectDetailDTO<GuidanceDTO>> {
    return this.show<ObjectDetailDTO<GuidanceDTO>>(
      environment.API_BASE_URL + '/guidance/find/' + id
    );
  }

  storeGuidanceData(requestBody: GuidanceInsertBodyDTO): Observable<ResponseMaster<'data', GuidanceDTO>> {
    return this.post<ResponseMaster<'data', GuidanceDTO>, GuidanceInsertBodyDTO>(
      environment.API_BASE_URL + '/guidance',
      requestBody
    );
  }

  destroyGuidanceData(id: string): Observable<any> {
    return this.delete(
      environment.API_BASE_URL + '/guidance/delete',
      id
    );
  }

  updateGuidanceData(id: string, requestBody: GuidanceUpdateBodyDTO): Observable<ResponseMaster<'data', GuidanceDTO>> {
    return this.put<ResponseMaster<'data', GuidanceDTO>, GuidanceUpdateBodyDTO>(
      environment.API_BASE_URL + '/guidance/update',
      id,
      requestBody
    );
  }
}
