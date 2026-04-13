import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DropdownDTO } from 'src/app/core/dtos/dropdown.dto';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { HttpService, ResponseMaster } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { MemberTypeRequestBodyDTO } from '../dtos/member-type-request-body.dto';

@Injectable({
  providedIn: 'root'
})
export class MemberTypeService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getMemberTypeData(): Observable<ObjectResultDTO<DropdownDTO>> {
    return this.get<ObjectResultDTO<DropdownDTO>>(
      environment.API_BASE_URL + '/member-type'
    );
  }

  storeMemberTypeData(requestBody: MemberTypeRequestBodyDTO): Observable<ResponseMaster<'data', DropdownDTO>> {
    return this.post<ResponseMaster<'data', DropdownDTO>, MemberTypeRequestBodyDTO>(
      environment.API_BASE_URL + '/member-type/create',
      requestBody
    );
  }

  destroyMemberTypeData(id: string): Observable<any> {
    return this.delete(
      environment.API_BASE_URL + '/member-type/delete',
      id
    );
  }

  updateMemberTypeData(id: string, requestBody: MemberTypeRequestBodyDTO): Observable<ResponseMaster<'data', DropdownDTO>> {
    return this.put<ResponseMaster<'data', DropdownDTO>, MemberTypeRequestBodyDTO>(
      environment.API_BASE_URL + '/member-type/update',
      id,
      requestBody
    );
  }
}
