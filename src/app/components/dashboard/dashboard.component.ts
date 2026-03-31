import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { DashboardService } from '../../services/dashboard.service';
import { UserDashboardResponse } from '../../models/dashboard.model';
import { NavbarComponent } from '../navbar/navbar.component';
import { ChartComponent } from '../chart/chart.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent, ChartComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  dashboardData: UserDashboardResponse | null = null;
  loading: boolean = true;
  error: string = '';
  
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

  ngOnInit(): void {
    this.loadAvailableYears();
  }

  loadAvailableYears(): void {
    this.loading = true;
    this.dashboardService.getAvailableYears().subscribe({
      next: (years) => {
        console.log('Available years:', years);
        this.years = years;
        if (years.length > 0) {
          this.selectedYear = years[0];
          this.loadDashboardData();
        } else {
          this.loading = false;
          this.error = 'No data available for this user';
        }
      },
      error: (err) => {
        console.error('Error loading available years:', err);
        // Fallback: use current year
        const currentYear = new Date().getFullYear();
        this.years = [currentYear];
        this.selectedYear = currentYear;
        this.loadDashboardData();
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

  loadDashboardData(): void {
    this.loading = true;
    this.error = '';

    console.log(`Loading dashboard data for month: ${this.selectedMonth}, year: ${this.selectedYear}`);

    this.dashboardService.getDashboardData(this.selectedMonth, this.selectedYear)
      .subscribe({
        next: (data) => {
          console.log('Dashboard data received:', data);
          this.dashboardData = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading dashboard data:', err);
          this.error = err.error?.message || 'Failed to load dashboard data';
          this.loading = false;
        }
      });
  }

  onMonthChange(): void {
    this.loadDashboardData();
  }

  onYearChange(): void {
    this.loadDashboardData();
  }

  logout(): void {
    this.authService.logout();
  }
}
