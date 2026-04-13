import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class UploadFileService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  storeData(requestBody: FormData): Observable<any> {
    return this.post(
      environment.mediaUrl + '/upload',
      requestBody
    );
  }

  storeDataV2(requestBody: FormData): Observable<any> {
    return this.post(
      environment.mediaUrlV2 + '/upload',
      requestBody
    );
  }
}
