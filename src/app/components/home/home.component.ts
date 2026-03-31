import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  currentYear = new Date().getFullYear();

  features = [
    {
      icon: '☀️',
      title: 'Solar Generation Tracking',
      description: 'Monitor your solar panel energy generation in real-time with detailed analytics.'
    },
    {
      icon: '⚡',
      title: 'Consumption Analytics',
      description: 'Track your energy consumption patterns and optimize your usage for maximum savings.'
    },
    {
      icon: '📊',
      title: 'Smart Insights',
      description: 'Get intelligent recommendations based on your energy usage patterns and trends.'
    },
    {
      icon: '🌍',
      title: 'Environmental Impact',
      description: 'See how much carbon footprint you\'re reducing by using solar energy.'
    },
    {
      icon: '💰',
      title: 'Cost Savings',
      description: 'Calculate your savings and ROI from solar energy investments over time.'
    },
    {
      icon: '📱',
      title: 'Mobile Friendly',
      description: 'Access your dashboard anywhere, anytime with our responsive design.'
    }
  ];

  constructor(private router: Router) {}

  navigateToLogin(): void {
    this.router.navigate(['/login']);
  }

  navigateToSignup(): void {
    this.router.navigate(['/signup']);
  }
}
