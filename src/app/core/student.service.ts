import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private baseUrl = `${environment.apiBaseUrl}/student`;

  constructor(private http: HttpClient) {}

  updateSubjects(body: any) {
    return this.http.post<void>(`${this.baseUrl}/subjects`, body);
  }

  getLatestResults(studentId: string) {
    return this.http.get<any>(`${this.baseUrl}/results/${studentId}`);
  }

  getRecommendations(studentId: string) {
    return this.http.get<any[]>(`${this.baseUrl}/student/${studentId}/recommendations`);
  }
}
