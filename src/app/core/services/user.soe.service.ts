import { Injectable } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { environment } from 'src/environments/environment.development';
import { lastValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { HttpService } from 'src/app/core/services/http.service';
import { SoeDTO } from '../dtos/soe.dto';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { LocalStorageService } from './local-storage.service';
import { LocalStorageDTO } from '../dtos/local-storage.dto';

interface ResponseSoe {
  body: SoeDTO,
  headers: {
    personalNumber: string;
    status: string;
  };
  message: string;
  time: Date;
}

@Injectable({
  providedIn: 'root'
})
export class UserSoeService extends HttpService {

  constructor(
    private readonly httpClient: HttpClient,
    private readonly keycloak: KeycloakService,
    private readonly localStorageService: LocalStorageService,
  ) {
    super(httpClient);
  }

  async getUserInfo(personalNumber?: string): Promise<SoeDTO | null> {
    if (!personalNumber) personalNumber = this.keycloak.getUsername();

    const request = this.get(
      environment.soeUrl + '/employee/' + personalNumber
    );

    const response = await lastValueFrom(request) as ResponseSoe;

    if (!response) {
      return null;
    }

    const result = response.body;
    

    return result;
  }

  getUserInfoFromLocalStorage(): SoeDTO | null {
    if (localStorage.getItem(LocalServiceConst.USER_INFO)){
      return JSON.parse(
        this.localStorageService.getData(
          LocalServiceConst.USER_INFO
        ) as unknown as string
      ) as SoeDTO;
    } else {
      return null;
    }
  }

  getRoleFromLocalStorage(): string | null {
    if (localStorage.getItem(LocalServiceConst.ROLE)){
      const object = this.localStorageService.getData(
        LocalServiceConst.ROLE
      ) as unknown as LocalStorageDTO<string>;
      return object.result;
    } else {
      return null;
    }
  }

  async getEmployeeInfo(personalNumber: string): Promise<SoeDTO> {
    const request = this.get(
      environment.soeUrl + '/employee/' + personalNumber
    );
    const response = await lastValueFrom(request) as ResponseSoe;
    const result = response.body;

    return result;
  }
}
