import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { HttpService } from 'src/app/core/services/http.service';
import { SummaryNumberDTO } from '../dtos/summary-number.dto';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class SummaryNumberService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getSummaryNumberData(params: object | undefined): Observable<ObjectResultDTO<SummaryNumberDTO>> {
    if (params) {
      return this.get<ObjectResultDTO<SummaryNumberDTO>>(
        environment.API_BASE_URL + '/programs/summary',
        params
      );
    }

    return this.get<ObjectResultDTO<SummaryNumberDTO>>(
      environment.API_BASE_URL + '/programs/summary'
    );
  }
}
