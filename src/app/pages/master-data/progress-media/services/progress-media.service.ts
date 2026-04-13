import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DropdownDTO } from 'src/app/core/dtos/dropdown.dto';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { HttpService, ResponseMaster } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { ProgressMediaRequestBodyDTO } from '../dtos/progress-media-request-body.dto';

@Injectable({
  providedIn: 'root'
})
export class ProgressMediaService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getProgressMediaData(): Observable<ObjectResultDTO<DropdownDTO>> {
    return this.get<ObjectResultDTO<DropdownDTO>>(
      environment.API_BASE_URL + '/progress-media'
    );
  }

  storeProgressMediaData(requestBody: ProgressMediaRequestBodyDTO): Observable<ResponseMaster<'data', DropdownDTO>> {
    return this.post<ResponseMaster<'data', DropdownDTO>, ProgressMediaRequestBodyDTO>(
      environment.API_BASE_URL + '/progress-media/create',
      requestBody
    );
  }

  destroyProgressMediaData(id: string): Observable<any> {
    return this.delete(
      environment.API_BASE_URL + '/progress-media/delete',
      id
    );
  }

  updateProgressMediaData(id: string, requestBody: ProgressMediaRequestBodyDTO): Observable<ResponseMaster<'data', DropdownDTO>> {
    return this.put<ResponseMaster<'data', DropdownDTO>, ProgressMediaRequestBodyDTO>(
      environment.API_BASE_URL + '/progress-media/update',
      id,
      requestBody
    );
  }
}
