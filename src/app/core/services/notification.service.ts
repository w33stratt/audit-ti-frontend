import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { lastValueFrom, Observable } from 'rxjs';
import {
  HttpService,
  ResponseMaster,
} from 'src/app/core/services/http.service';
import { environment } from 'src/environments/environment.development';
import { NotificationDTO } from '../dtos/notification.dto';
import { NotificationRequestBodyDTO } from '../dtos/notification-request-body.dto';
import { MessageUtil } from '../utils/message.util';
import { SoeDTO } from '../dtos/soe.dto';

export type PathNotification =
  | '/audit-finding/detail-finding'
  | '/audit-finding/detail-temporary'
  | '/audit-program/detail'
  | '/audit-testing/detail'
  | '/audit-summary/detail';

export interface notificationObjectParams {
  message: string;
  data: Array<string>;
  id: string;
  userInfo: SoeDTO;
  role: string;
  path: PathNotification;
}

@Injectable({
  providedIn: 'root',
})
export class NotificationService extends HttpService {
  messageUtil: MessageUtil = new MessageUtil();

  constructor(private readonly httpClient: HttpClient) {
    super(httpClient);
  }

  getNotificationData(
    personalNumber: string
  ): Observable<ResponseMaster<'data', NotificationDTO[]>> {
    return this.get(
      environment.notifUrl +
        '?channel=notification/auditti&filter=toNumber&value=' +
        personalNumber
    );
  }

  storeData(requestBody: any): Observable<any> {
    return this.post(environment.notifUrl + '?channel=auditti', requestBody);
  }

  updateNotificationData(requestBody: object, id: string): Observable<any> {
    return this.putNotification(
      environment.notifUrl + '?unique_id=' + id,
      requestBody
    );
  }

  async postNotifications(params: notificationObjectParams): Promise<void> {
    let notificationObject: NotificationRequestBodyDTO = {
      requestProjectId: params.id,
      message: '',
      fromNumber: params.userInfo.personalNumber,
      fromName: params.userInfo.personalName,
      fromUnit: params.userInfo.personalUnit,
      toNumber: '',
      toName: params.path,
      toUnit: '',
      isViewed: false,
      createdBy: params.userInfo.personalNumber,
      createdAt: new Date(),
      updatedBy: '',
      updatedAt: new Date(),
    };
    try {
      for (let i = 0; i < params.data.length; i++) {
        notificationObject = {
          ...notificationObject,
          message: params.message,
          toNumber: params.data[i],
        };
        await this.postNotificationItem(notificationObject);
      }
    } catch (_) {
      this.messageUtil.swalMessage(
        'Error while sending notification, please to notify manually',
        'error'
      );
    }
  }

  async postNotificationItem(body: NotificationRequestBodyDTO): Promise<void> {
    await lastValueFrom(this.storeData(body));
  }
}
