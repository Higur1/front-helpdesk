import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { Ticket } from '../models/ticket';
import { Page } from '../models/page';
import { TicketComment } from '../models/ticket-comment';

@Injectable({
  providedIn: 'root'
})
export class TicketService {

  constructor(private http: HttpClient) { }

  findById(id: any): Observable<Ticket> {
    return this.http.get<Ticket>(`${API_CONFIG.baseUrl}/tickets/${id}`);
  }

  findAll(page = 0, size = 20, search = '', status = ''): Observable<Page<Ticket>> {
    let params = new HttpParams().set('page', String(page)).set('size', String(size));
    if (search) { params = params.set('search', search); }
    if (status) { params = params.set('status', status); }
    return this.http.get<Page<Ticket>>(`${API_CONFIG.baseUrl}/tickets`, { params });
  }

  create(ticket: Ticket): Observable<Ticket> {
    return this.http.post<Ticket>(`${API_CONFIG.baseUrl}/tickets`, ticket);
  }

  update(ticket: Ticket): Observable<Ticket> {
    return this.http.put<Ticket>(`${API_CONFIG.baseUrl}/tickets/${ticket.id}`, ticket);
  }

  updateAsCustomer(id: any, payload: { title: string; observation: string }): Observable<Ticket> {
    return this.http.patch<Ticket>(`${API_CONFIG.baseUrl}/tickets/${id}`, payload);
  }

  findComments(id: any): Observable<TicketComment[]> {
    return this.http.get<TicketComment[]>(`${API_CONFIG.baseUrl}/tickets/${id}/comments`);
  }

  addComment(id: any, text: string): Observable<TicketComment> {
    return this.http.post<TicketComment>(`${API_CONFIG.baseUrl}/tickets/${id}/comments`, { text });
  }
}
