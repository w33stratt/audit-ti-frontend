import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, OnDestroy } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { HttpParamsUtil } from 'src/app/core/utils/http-params.util';

export type ResponseMaster<U extends string, T> = Record<U, T>;

@Injectable()
export abstract class HttpService implements OnDestroy {

  http: HttpClient;
  httpParamUtil: HttpParamsUtil;

  private readonly unsubscribe$: Subject<void> = new Subject();

  constructor(
    client: HttpClient,
  ) {
    this.http = client;
    this.httpParamUtil = new HttpParamsUtil;
  }

  get<T>(url: string, httpParams?: object): Observable<T> {
    if (httpParams) {
      const params: HttpParams = this.httpParamUtil.generateHttpParams(httpParams as Object);

      return this.http.get<T>(`${url}`, { params: params });
    }

    return this.http.get<T>(`${url}`);
  }

  show<T>(url: string): Observable<T> {

    return this.http.get<T>(`${url}`);
  }

  post<T, U>(url: string, requestBody: U): Observable<T> {
    
    return this.http.post<T>(`${url}`, requestBody);
  }

  put<T, U>(url: string, id: string, requestBody: U): Observable<T> {

    return this.http.put<T>(`${url}/${id}`, requestBody);
  }

  putWithCustomUrl<T>(url: string, id: string, httpParams: any): Observable<T> {

    return this.http.put<T>(`${url}/${id}` + '?roleUser=' + httpParams.roleUser + '&approvalStatus=' + httpParams.approvalStatus, {});
  }

  putNotification<T>(url: string, requestBody: T): Observable<any> {
    
    return this.http.put<T>(`${url}`, requestBody);
  }

  delete<T>(url: string, id: string): Observable<any> {
    
    return this.http.delete<T>(`${url}/${id}`);
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

}
