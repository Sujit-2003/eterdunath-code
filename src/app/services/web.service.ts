import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ToasterService } from './toaster.service';
import { BehaviorSubject, catchError, map, Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { EncrDecrService } from './encr-decr-service.service';
import { DatePipe } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class WebService {

  userDetails$: Observable<any>;
  userSubject: BehaviorSubject<any>;
  masterData$: Observable<any>;
  masterSubject: BehaviorSubject<any>;
  categories$: Observable<any>;
  categorySubject: BehaviorSubject<any>;
  date = new Date();

  constructor(private http: HttpClient, private toasterService: ToasterService, private encryptDecrypt: EncrDecrService) {
     this.userSubject = new BehaviorSubject<any>(undefined);
     this.userDetails$ = this.userSubject.asObservable();
     this.masterSubject = new BehaviorSubject<any>(undefined);
     this.masterData$ = this.masterSubject.asObservable();
     this.categorySubject = new BehaviorSubject<any>(undefined);
     this.categories$ = this.categorySubject.asObservable();
     this.getUser();
     this.getMasterData();
     this.getCategoryData();
   }

  private getBaseUrl(url: any): string {
    return environment.apiBaseUrl + url;
  }
  public FileUpload(url: any, data: any): Observable<any> {
    const serviceUrl: string = this.getBaseUrl(url);
    const headers: any = {
      'Content-Type': 'multipart/form-data', 
      'Accept': '/'
    };
    return this.http.post(serviceUrl, data, headers).pipe(
      map((res: any) => {
        if (res.code === 0) {
          this.toasterService.showSuccess(res.message);
        } else {
          this.toasterService.showError(res.message);
        }
        return res;
      }),
      catchError( (Error) => this.handleError(Error))
    );
  }

  public PostNoHeadersWithAlert(url: string, data: any): Observable<any> {
    return this.PostWithNoHeaders(url, data).pipe(
      map((res: any) => {
        if (res.code === 0) {
          this.toasterService.showSuccess(res.message);
        } else {
          this.toasterService.showError(res.message);
        }
        return res;
      }),
      catchError( (Error) => this.handleError(Error))
    )
  }

  public PostWithNoHeaders(url: string, data: any): Observable<any> {
    const serviceUrl: string = this.getBaseUrl(url);
    return this.http.post(serviceUrl, data).pipe(
      catchError( (Error) => this.handleError(Error))
    )
  }

  public PostStaticWithAlert(url: string, data: any): Observable<any> {
    return this.PostWithStaticHeaders(url, data).pipe(
      map((res: any) => {
        if (res.code === 0) {
          this.toasterService.showSuccess(res.message);
        } else {
          this.toasterService.showError(res.message);
        }
        return res;
      }),
      catchError( (Error) => this.handleError(Error))
    )
  }

  public PostOTPVerification(url: string, data: any, headers: any): Observable<any> {
    const serviceUrl: string = this.getBaseUrl(url);
    const header: any = {
      headers: new HttpHeaders(headers)
    };
    return this.http.post(serviceUrl, data, header).pipe(
      map((res: any) => {
        if (res.code === 0) {
          this.toasterService.showSuccess(res.message);
        } else {
          this.toasterService.showError(res.message);
        }
        return res;
      }),
      catchError( (Error) => this.handleError(Error))
    )
  }

  public PostDynamicWithAlert(url: string, data: any): Observable<any> {
    return this.PostWithDynamicHeaders(url, data).pipe(
      map((res: any) => {
        if (res.code === 0) {
          this.toasterService.showSuccess(res.message);
        } else {
          this.toasterService.showError(res.message);
        }
        return res;
      }),
      catchError( (Error) => this.handleError(Error))
    )
  }

  public PostWithStaticHeaders(url: string, data: any): Observable<any> {
    const serviceUrl: string = this.getBaseUrl(url);
    const datePipe = new DatePipe('en_US');
    const header = datePipe.transform(this.date, 'yyyy-MM-dd') + ' 12:23:45.666';
    const encryHeader = 'Bearer ' + this.encryptDecrypt.getencriptData(header);
    const headers: any = {
      headers: new HttpHeaders({
        'Authorization': encryHeader
      })
    };
    return this.http.post(serviceUrl, data, headers);
  }

  public PostWithDynamicHeaders(url: string, data: any): Observable<any> {
    const headers: any = {
      headers: new HttpHeaders({
        'Authorization':'Bearer ' + this.getUserDetails().auth_token
      })
    };
    // const dynamicHeaders = new HttpHeaders(headers)
    const serviceUrl: string = this.getBaseUrl(url);
    return this.http.post(serviceUrl, data, headers);
  }

  public PostWithAlert(url: any, data: any): Observable<any> {
    const serviceUrl: string = this.getBaseUrl(url);
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.post(serviceUrl, data, {headers}).pipe(
      map((res: any) => {
        if (res.code === 0) {
          this.toasterService.showSuccess(res.message);
        } else {
          this.toasterService.showError(res.message);
        }
        return res;
      }),
      catchError( (Error) => this.handleError(Error))
    );
  }
  public handleError(error: HttpErrorResponse) {
    console.log(error);
    const message = error.error?.message;
    this.toasterService?.showError(`Backend returned code ${error.status}, ` + `body was: ${message}`)
    return throwError(error.error);
  }
  public Post(url: any, data: any): Observable<any> {
    const serviceUrl: string = this.getBaseUrl(url);
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.post(serviceUrl, data, {headers}).pipe(
      // map((res: any) => {return this.getDetails(res)}),
      catchError( (Error) => this.handleError(Error)),
    );
  }

  public getUserDetails() {
    const temp = localStorage.getItem('User_Details');
    return temp ? JSON.parse(temp) : undefined;
  }

  public getUser() {
    this.userSubject.next(this.getUserDetails());
  }

  public setUserDetails(data: any) {
    localStorage.setItem('User_Details', JSON.stringify(data));
    this.userSubject.next(data);
  }

  public clearUserDetails() {
    localStorage.removeItem('User_Details');
    this.userSubject.next(undefined);
  }

  public getMasterData() {
    const temp = sessionStorage.getItem('Master_Data');
    if (temp) {
      this.masterSubject.next(JSON.parse(temp));
      return JSON.parse(temp);
    } else {
      this.PostWithNoHeaders('getAppMasterData', {}).subscribe((res: any) => {
        if (res.code === 0) {
          this.masterSubject.next(res.data);
          sessionStorage.setItem('Master_Data', JSON.stringify(res.data));
          return res.data;
        } else {
          return undefined;
        }
      });
    }
  }

   public getCategoryData() {
    const temp = sessionStorage.getItem('Category_Data');
    if (temp) {
      this.categorySubject.next(JSON.parse(temp));
      return JSON.parse(temp);
    } else {
      this.PostWithStaticHeaders('getCategories', {cstatus: '0'}).subscribe((res: any) => {
        if (res.code === 0) {
          this.categorySubject.next(res.categories);
          sessionStorage.setItem('Category_Data', JSON.stringify(res.categories));
          return res.categories;
        } else {
          return undefined;
        }
      });
    }
  }

  private getDateTime(): string {
        // console.log(localStorage.getItem('User_Details'));
      return this.getUserDetails().ldatetime;
  }
  private getTokenid(): string {
      return this.getUserDetails().tokenid;
  }
  private getSessionid(): string {
      return this.getUserDetails().sessionid;
  }


}
