import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CareersService {
  private baseUrl = `${environment.apiBaseUrl}/careers`;

  constructor(private http: HttpClient) {}

  getCareers() {
    return this.http.get<any[]>(`${this.baseUrl}/recommendations`);
  }
}
