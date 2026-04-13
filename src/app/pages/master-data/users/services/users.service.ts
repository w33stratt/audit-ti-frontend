import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { HttpService, ResponseMaster } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { UsersRequestBodyDTO } from '../dtos/users-request-body.dto';
import { TemporaryFindingAuditeeDTO } from 'src/app/pages/audit-finding/dtos/temporary-finding-auditee.dto';

@Injectable({
  providedIn: 'root'
})
export class UsersService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getUsersData(): Observable<ObjectResultDTO<TemporaryFindingAuditeeDTO>> {
    return this.get<ObjectResultDTO<TemporaryFindingAuditeeDTO>>(
      environment.API_BASE_URL + '/auditee'
    );
  }

  storeUsersData(requestBody: UsersRequestBodyDTO): Observable<ResponseMaster<'data', TemporaryFindingAuditeeDTO>> {
    return this.post<ResponseMaster<'data', TemporaryFindingAuditeeDTO>, UsersRequestBodyDTO>(
      environment.API_BASE_URL + '/auditee/create',
      requestBody
    );
  }

  destroyUsersData(id: string): Observable<any> {
    return this.delete(
      environment.API_BASE_URL + '/auditee/delete',
      id
    );
  }

  updateUsersData(id: string, requestBody: UsersRequestBodyDTO): Observable<ResponseMaster<'data', TemporaryFindingAuditeeDTO>> {
    return this.put<ResponseMaster<'data', TemporaryFindingAuditeeDTO>, UsersRequestBodyDTO>(
      environment.API_BASE_URL + '/auditee/update',
      id,
      requestBody
    );
  }
}
