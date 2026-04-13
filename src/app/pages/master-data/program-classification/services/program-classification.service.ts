import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DropdownDTO } from 'src/app/core/dtos/dropdown.dto';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { HttpService, ResponseMaster } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { ProgramClassificationRequestBodyDTO } from '../dtos/program-classification-request-body.dto';
import { ChartDTO } from 'src/app/core/dtos/chart.dto';

@Injectable({
  providedIn: 'root'
})
export class ProgramClassificationService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getProgramClassificationData(): Observable<ObjectResultDTO<DropdownDTO>> {
    return this.get<ObjectResultDTO<DropdownDTO>>(
      environment.API_BASE_URL + '/classification'
    );
  }

  storeProgramClassificationData(requestBody: ProgramClassificationRequestBodyDTO): Observable<ResponseMaster<'data', DropdownDTO>> {
    return this.post<ResponseMaster<'data', DropdownDTO>, ProgramClassificationRequestBodyDTO>(
      environment.API_BASE_URL + '/classification/create',
      requestBody
    );
  }

  destroyProgramClassificationData(id: string): Observable<any> {
    return this.delete(
      environment.API_BASE_URL + '/classification/delete',
      id
    );
  }

  updateProgramClassificationData(id: string, requestBody: ProgramClassificationRequestBodyDTO): Observable<ResponseMaster<'data', DropdownDTO>> {
    return this.put<ResponseMaster<'data', DropdownDTO>, ProgramClassificationRequestBodyDTO>(
      environment.API_BASE_URL + '/classification/update',
      id,
      requestBody
    );
  }

  getClassificationDashboard(): Observable<ObjectResultDTO<ChartDTO>> {
    return this.get<ObjectResultDTO<ChartDTO>>(
      environment.API_BASE_URL + '/classification/static'
    );
  }
}
