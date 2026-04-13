import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { ObjectDetailDTO } from 'src/app/core/dtos/object-detail.dto';
import { ReviewsInsertBodyDTO } from '../dtos/reviews-insert-body.dto';
import { ReviewsDTO } from '../dtos/reviews.dto';

@Injectable({
  providedIn: 'root'
})
export class ReviewsService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  storeReviewsData(requestBody: ReviewsInsertBodyDTO): Observable<ObjectDetailDTO<ReviewsDTO>> {
    return this.post<ObjectDetailDTO<ReviewsDTO>, ReviewsInsertBodyDTO>(
      environment.API_BASE_URL + '/temporary-findings/review/create',
      requestBody
    );
  }

  updateReviewsData(id: string, requestBody: ReviewsInsertBodyDTO): Observable<ObjectDetailDTO<ReviewsDTO>> {
    return this.put<ObjectDetailDTO<ReviewsDTO>, ReviewsInsertBodyDTO>(
      environment.API_BASE_URL + '/temporary-findings/review/update',
      id,
      requestBody
    );
  }

  destroyReviewsData(id: string): Observable<any> {
    return this.delete(
      environment.API_BASE_URL + '/temporary-findings/review/delete',
      id
    );
  }
}
