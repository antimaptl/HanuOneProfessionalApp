import apiClient from '../client/apiClient';

export interface DashboardResponse {
  opd_today: number;
  online_consultations_today: number;
  follow_ups_today: number;
  admitted_patients: number;
  patients_requiring_review: number;
  rounds_today: number;
  procedures_today: number;
  surgeries_today: number;
  todays_fees: number;
  locations: Array<{ location_id: string; name: string }>;
  care_team_summary: {
    active_teams: number;
    members_online: number;
  };
  earnings: {
    consultation: number;
    round: number;
    procedure: number;
    surgery: number;
    gross: number;
    hanuone_fee: number;
    net: number;
    pending: number;
    settled: number;
  };
}

export const dashboardApi = {
  /**
   * Get physician dashboard summary metrics
   * GET /api/v1/physician/dashboard
   */
  async getDashboardSummary(date?: string) {
    const response = await apiClient.get('/physician/dashboard', {
      params: date ? { date } : undefined,
    });
    return response.data;
  },
};

export default dashboardApi;
