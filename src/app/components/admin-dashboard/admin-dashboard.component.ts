import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { DashboardService } from '../../services/dashboard.service';
import { AdminDashboardResponse } from '../../models/dashboard.model';
import { NavbarComponent } from '../navbar/navbar.component';
import { ChartComponent } from '../chart/chart.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent, ChartComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  dashboardData: AdminDashboardResponse | null = null;
  loading: boolean = true;
  error: string = '';
  
  selectedUserId: number | null = null;
  selectedMonth: number = new Date().getMonth() + 1;
  selectedYear: number = new Date().getFullYear();
  
  months = [
    { value: 1, label: 'January' },
    { value: 2, label: 'February' },
    { value: 3, label: 'March' },
    { value: 4, label: 'April' },
    { value: 5, label: 'May' },
    { value: 6, label: 'June' },
    { value: 7, label: 'July' },
    { value: 8, label: 'August' },
    { value: 9, label: 'September' },
    { value: 10, label: 'October' },
    { value: 11, label: 'November' },
    { value: 12, label: 'December' }
  ];

  years: number[] = [];

  constructor(
    private authService: AuthService,
    private dashboardService: DashboardService
  ) {
    this.initializeYears();
  }

  // Getter to filter only USER role users
  get regularUsers() {
    if (!this.dashboardData?.users) {
      return [];
    }
    return this.dashboardData.users.filter(user => 
      user.role === 'USER' || user.role === 'ROLE_USER'
    );
  }

  ngOnInit(): void {
    this.loadAvailableYears();
  }

  loadAvailableYears(): void {
    this.dashboardService.getAdminAvailableYears(this.selectedUserId || undefined).subscribe({
      next: (years) => {
        this.years = years;
        if (years.length > 0) {
          this.selectedYear = years[0];
          this.loadAdminDashboardData();
        }
      },
      error: () => {
        // Fallback: use current year
        const currentYear = new Date().getFullYear();
        this.years = [currentYear];
        this.selectedYear = currentYear;
        this.loadAdminDashboardData();
      }
    });
  }

  initializeYears(): void {
    // This method is no longer needed but kept for backward compatibility
    const currentYear = new Date().getFullYear();
    for (let i = currentYear - 5; i <= currentYear + 1; i++) {
      this.years.push(i);
    }
  }

  loadAdminDashboardData(): void {
    this.loading = true;
    this.error = '';

    this.dashboardService.getAdminDashboardData(
      this.selectedUserId || undefined,
      this.selectedMonth,
      this.selectedYear
    ).subscribe({
      next: (data) => {
        this.dashboardData = data;
        if (!this.selectedUserId && data.selectedUser) {
          this.selectedUserId = data.selectedUser.id;
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to load admin dashboard data';
        this.loading = false;
      }
    });
  }

  onUserChange(): void {
    this.loadAvailableYears();
  }

  onMonthChange(): void {
    this.loadAdminDashboardData();
  }

  onYearChange(): void {
    this.loadAdminDashboardData();
  }

  logout(): void {
    this.authService.logout();
  }
}
