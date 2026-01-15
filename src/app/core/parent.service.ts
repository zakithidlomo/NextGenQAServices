import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ParentService {
  private baseUrl = `${environment.apiBaseUrl}/parent`;

  constructor(private http: HttpClient) {}

  linkStudent(email: string) {
    return this.http.post<void>(`${this.baseUrl}/link-student`, { studentEmail: email });
  }

  getStudents() {
    return this.http.get<any[]>(`${this.baseUrl}/students`);
  }
}
