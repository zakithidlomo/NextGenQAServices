import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment'; // adjust path if needed

export interface ContactPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  postalCode?: string;
  subject: string;
  message: string;
  consent: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  // e.g. https://mentormindai-api.azurewebsites.net/api/contact
  private readonly baseUrl = `${environment.apiBaseUrl}/contact`;

  constructor(private http: HttpClient) {}

  /**
   * Sends the contact form payload to the backend.
   * Returns an Observable that completes when the request finishes.
   */
  sendContactMessage(payload: ContactPayload): Observable<void> {
    return this.http.post<void>(this.baseUrl, payload);
  }
}
