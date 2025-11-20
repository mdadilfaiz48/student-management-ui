import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmailService {
  url = 'http://localhost:8080/auth/student';
  email = '';
  constructor(private http: HttpClient) {}

  verifyEmail(email: string): Observable<string> {
    console.log('calling email init api ......' + email);
    return this.http.post<string>(`${this.url}/verify/email/init`, { emailId: email });
  }
}
