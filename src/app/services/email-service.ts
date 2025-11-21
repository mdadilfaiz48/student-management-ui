import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface IOTPResponse {
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class EmailService {
  url = 'http://localhost:8080/auth/student';

  constructor(private http: HttpClient) {}

  verifyEmail(email: string): Observable<HttpResponse<IOTPResponse>> {
    console.log('calling email init api ......' + email);
    return this.http.post<IOTPResponse>(
      `${this.url}/verify/email/init`,
      { emailId: email }, // request body
      { observe: 'response' } // return full response including status
    );
  }

  verifyOtp(email: string, otp: string): Observable<HttpResponse<IOTPResponse>> {
    console.log('Calling OTP verification API: ' + otp);
    return this.http.post<IOTPResponse>(
      `${this.url}/verify/email/confirm`, // backend endpoint
      { emailId: email, otp: otp },
      { observe: 'response' } // request body
    );
  }
}
