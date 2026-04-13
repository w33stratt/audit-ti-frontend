import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { HttpService } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { TemporaryFindingProgramDTO } from '../dtos/temporary-finding-program.dto';

@Injectable({
  providedIn: 'root'
})
export class TemporaryFindingProgramService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getTemporaryFindingProgramData(params: object | undefined): Observable<ObjectResultDTO<TemporaryFindingProgramDTO>> {
    if (params) {
      return this.get<ObjectResultDTO<TemporaryFindingProgramDTO>>(
        environment.API_BASE_URL + '/temporary-findings/program',
        params
      );
    }

    return this.get<ObjectResultDTO<TemporaryFindingProgramDTO>>(
      environment.API_BASE_URL + '/temporary-findings/program'
    );
  }
}
