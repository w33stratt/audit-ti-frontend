import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { FeedbackRequestBodyDTO } from '../dtos/feedback-request-body.dto';
import { FeedbackDTO } from '../dtos/feedback.dto';
import { FeedbackResultDTO } from '../dtos/feedback-result.dto';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getFeedbackData(params: object): Observable<FeedbackResultDTO<FeedbackDTO>> {
    return this.get<FeedbackResultDTO<FeedbackDTO>>(
      environment.reviewUrl + '/review?app=audit-ti',
      params
    );
  }

  storeData(requestBody: FeedbackRequestBodyDTO): Observable<FeedbackDTO> {
    return this.post(
      environment.reviewUrl + '/review',
      requestBody
    );
  }
}
