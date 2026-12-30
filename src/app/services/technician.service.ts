import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_CONFIG } from '../config/api.config';
import { Observable } from 'rxjs';
import { Technician } from '../models/technician';
import { Page } from '../models/page';

@Injectable({
  providedIn: 'root'
})
export class TechnicianService {

  constructor(private httpClient: HttpClient) { }

  findAll(page = 0, size = 20, search = '', active = true): Observable<Page<Technician>> {
    let params = new HttpParams().set('page', String(page)).set('size', String(size)).set('active', String(active));
    if (search) { params = params.set('search', search); }
    return this.httpClient.get<Page<Technician>>(`${API_CONFIG.baseUrl}/technicians`, { params });
  }

  create(technician: Technician): Observable<Technician> {
    return this.httpClient.post<Technician>(`${API_CONFIG.baseUrl}/technicians`, technician);
  }
  
  findById(id: any): Observable<Technician>{
    return this.httpClient.get<Technician>(`${API_CONFIG.baseUrl}/technicians/${id}`);
  }

  update(technician: Technician): Observable<Technician> {
    return this.httpClient.put<Technician>(`${API_CONFIG.baseUrl}/technicians/${technician.id}`, technician)
  }

  delete(technician: Technician): Observable<Technician> {
    return this.httpClient.delete<Technician>(`${API_CONFIG.baseUrl}/technicians/${technician.id}`)
  }

  findSummary(): Observable<TechnicianSummary[]> {
    return this.httpClient.get<TechnicianSummary[]>(`${API_CONFIG.baseUrl}/technicians/summary`);
  }

  reactivate(id: any): Observable<void> {
    return this.httpClient.post<void>(`${API_CONFIG.baseUrl}/technicians/${id}/reactivate`, null);
  }
}

export interface TechnicianSummary {
  id: number;
  name: string;
}
