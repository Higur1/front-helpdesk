import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_CONFIG } from '../config/api.config';
import { Observable } from 'rxjs';
import { Customer } from '../models/customer';
import { Page } from '../models/page';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  constructor(private httpClient: HttpClient) { }

  findAll(page = 0, size = 20, search = '', active = true): Observable<Page<Customer>> {
    let params = new HttpParams().set('page', String(page)).set('size', String(size)).set('active', String(active));
    if (search) { params = params.set('search', search); }
    return this.httpClient.get<Page<Customer>>(`${API_CONFIG.baseUrl}/customers`, { params });
  }

  create(customer: Customer): Observable<Customer> {
    return this.httpClient.post<Customer>(`${API_CONFIG.baseUrl}/customers`, customer);
  }

  invite(email: string): Observable<void> {
    return this.httpClient.post<void>(`${API_CONFIG.baseUrl}/customers/invites`, { email });
  }
  
  findById(id: any): Observable<Customer>{
    return this.httpClient.get<Customer>(`${API_CONFIG.baseUrl}/customers/${id}`);
  }

  update(customer: Customer): Observable<Customer> {
    return this.httpClient.put<Customer>(`${API_CONFIG.baseUrl}/customers/${customer.id}`, customer)
  }

  delete(customer: Customer): Observable<Customer> {
    return this.httpClient.delete<Customer>(`${API_CONFIG.baseUrl}/customers/${customer.id}`)
  }

  reactivate(id: any): Observable<void> {
    return this.httpClient.post<void>(`${API_CONFIG.baseUrl}/customers/${id}/reactivate`, null);
  }
}
