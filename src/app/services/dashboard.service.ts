import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserDashboardResponse, AdminDashboardResponse } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private userApiUrl = 'http://localhost:8080/api/user';
  private adminApiUrl = 'http://localhost:8080/api/admin';

  constructor(private http: HttpClient) {}

  getDashboardData(month?: number, year?: number): Observable<UserDashboardResponse> {
    let url = `${this.userApiUrl}/dashboard`;
    const params: any = {};
    
    if (month) {
      params['month'] = month;
    }
    if (year) {
      params['year'] = year;
    }

    return this.http.get<UserDashboardResponse>(url, { params });
  }

  getAvailableYears(): Observable<number[]> {
    return this.http.get<number[]>(`${this.userApiUrl}/available-years`);
  }

  getAdminDashboardData(userId?: number, month?: number, year?: number): Observable<AdminDashboardResponse> {
    let url = `${this.adminApiUrl}/dashboard`;
    const params: any = {};
    
    if (userId) {
      params['userId'] = userId;
    }
    if (month) {
      params['month'] = month;
    }
    if (year) {
      params['year'] = year;
    }

    return this.http.get<AdminDashboardResponse>(url, { params });
  }

  getAdminAvailableYears(userId?: number): Observable<number[]> {
    const params: any = {};
    if (userId) {
      params['userId'] = userId;
    }
    return this.http.get<number[]>(`${this.adminApiUrl}/available-years`, { params });
  }
}
