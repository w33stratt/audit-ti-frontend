import {
    HttpEvent,
    HttpHandler,
    HttpInterceptor,
    HttpRequest,
  } from '@angular/common/http';
  import { Injectable } from '@angular/core';
  import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.development';
  
  @Injectable()
  export class HttpAuditTiApiHeader implements HttpInterceptor {
    intercept(
      request: HttpRequest<any>,
      next: HttpHandler
    ): Observable<HttpEvent<any>> {
      const isApiRequest = request.url.startsWith(environment.API_BASE_URL);
  
      if (isApiRequest) {
        request = request.clone({
          setHeaders: {
            'x-api-key': environment.BASE_URL_API_KEY,
          },
        });
      }
  
      return next.handle(request);
    }
  }
  