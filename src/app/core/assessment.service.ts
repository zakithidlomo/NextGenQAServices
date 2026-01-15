import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AssessmentService {
  private baseUrl = `${environment.apiBaseUrl}/recommendations`;

  constructor(private http: HttpClient) {}

  start() {
    return this.http.post<string>(`${this.baseUrl}/start`, {});
  }

  submit(body: any) {
    return this.http.post<any>(`${this.baseUrl}/submit`, body);
  }

  getStudentResults(studentId: any) {
    return this.http.get<any>(`${this.baseUrl}/${studentId}/dashboard`);
  }
}
