import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DropdownDTO } from 'src/app/core/dtos/dropdown.dto';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { HttpService, ResponseMaster } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { ProgramSubclassificationRequestBodyDTO } from '../dtos/program-subclassification-request-body.dto';

@Injectable({
  providedIn: 'root'
})
export class ProgramSubclassificationService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getProgramSubclassificationData(params?: object): Observable<ObjectResultDTO<DropdownDTO>> {
    return this.get<ObjectResultDTO<DropdownDTO>>(
      environment.API_BASE_URL + '/sub-classification',
      params
    );
  }

  storeProgramSubclassificationData(requestBody: ProgramSubclassificationRequestBodyDTO): Observable<ResponseMaster<'data', DropdownDTO>> {
    return this.post<ResponseMaster<'data', DropdownDTO>, ProgramSubclassificationRequestBodyDTO>(
      environment.API_BASE_URL + '/sub-classification/create',
      requestBody
    );
  }

  destroyProgramSubclassificationData(id: string): Observable<any> {
    return this.delete(
      environment.API_BASE_URL + '/sub-classification/delete',
      id
    );
  }

  updateProgramSubclassificationData(id: string, requestBody: ProgramSubclassificationRequestBodyDTO): Observable<ResponseMaster<'data', DropdownDTO>> {
    return this.put<ResponseMaster<'data', DropdownDTO>, ProgramSubclassificationRequestBodyDTO>(
      environment.API_BASE_URL + '/sub-classification/update',
      id,
      requestBody
    );
  }
}
