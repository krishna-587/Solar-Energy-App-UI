export interface AnalyticsSummary {
  weeklyAverageConsumption: number;
  weeklyAverageGeneration: number;
  weeklyAverageExport: number;
  monthlyAverageConsumption: number;
  monthlyAverageGeneration: number;
  monthlyAverageExport: number;
  yearlyAverageConsumption: number;
  yearlyAverageGeneration: number;
  yearlyAverageExport: number;
}

export interface DailyUsage {
  date: string;
  consumptionKwh: number;
  generationKwh: number;
  exportToGridKwh: number;
}

export interface UsageAlert {
  date: string;
  consumptionKwh: number;
  message: string;
}

export interface UserSummary {
  id: number;
  username: string;
  emailId: string;
  role: string;
}

export interface UserDashboardResponse {
  userId: number;
  username: string;
  emailId: string;
  selectedMonth: number;
  selectedYear: number;
  monthLabel: string;
  summary: AnalyticsSummary;
  dailyUsage: DailyUsage[];
  alerts: UsageAlert[];
  minConsumption: DailyUsage;
  maxConsumption: DailyUsage;
  minGeneration: DailyUsage;
  maxGeneration: DailyUsage;
  dailyLabels: string[];
  dailyConsumption: number[];
  dailyGeneration: number[];
  dailyExport: number[];
}

export interface AdminDashboardResponse {
  users: UserSummary[];
  selectedUser: UserSummary;
  selectedMonth: number;
  selectedYear: number;
  monthLabel: string;
  summary: AnalyticsSummary;
  dailyUsage: DailyUsage[];
  alerts: UsageAlert[];
  minConsumption: DailyUsage;
  maxConsumption: DailyUsage;
  minGeneration: DailyUsage;
  maxGeneration: DailyUsage;
  dailyLabels: string[];
  dailyConsumption: number[];
  dailyGeneration: number[];
  dailyExport: number[];
}
