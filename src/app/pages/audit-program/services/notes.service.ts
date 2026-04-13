import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { ObjectDetailDTO } from 'src/app/core/dtos/object-detail.dto';
import { NotesDTO } from '../dtos/notes.dto';
import { NotesInsertBodyDTO } from '../dtos/notes-insert-body.dto';

@Injectable({
  providedIn: 'root'
})
export class NotesService extends HttpService {

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  storeNotesData(requestBody: NotesInsertBodyDTO): Observable<ObjectDetailDTO<NotesDTO>> {
    return this.post<ObjectDetailDTO<NotesDTO>, NotesInsertBodyDTO>(
      environment.API_BASE_URL + '/programs/note/create',
      requestBody
    );
  }

  updateNotesData(id: string, requestBody: NotesInsertBodyDTO): Observable<ObjectDetailDTO<NotesDTO>> {
    return this.put<ObjectDetailDTO<NotesDTO>, NotesInsertBodyDTO>(
      environment.API_BASE_URL + '/programs/note/update',
      id,
      requestBody
    );
  }

  destroyNotesData(id: string): Observable<any> {
    return this.delete(
      environment.API_BASE_URL + '/programs/note/delete',
      id
    );
  }
}
