import apiClient from '../client/apiClient';

export interface LabReportReviewPayload {
  doctor_comments: string;
  requires_follow_up?: boolean;
  follow_up_notes?: string;
  additional_tests_needed?: string[];
}

export interface HealthCheckReviewPayload {
  doctor_comments: string;
  recommendations?: string[];
  require_followup?: boolean;
  followup_in_days?: number;
}

export const clinicalRecordsApi = {
  /**
   * List prescriptions for a patient
   * GET /api/v1/patients/:patientId/prescriptions
   */
  async getPatientPrescriptions(patientId: string, params?: { date_from?: string; date_to?: string }) {
    const response = await apiClient.get(`/patients/${patientId}/prescriptions`, { params });
    return response.data;
  },

  /**
   * Get single prescription details
   * GET /api/v1/prescriptions/:prescriptionId
   */
  async getPrescriptionDetails(prescriptionId: string) {
    const response = await apiClient.get(`/prescriptions/${prescriptionId}`);
    return response.data;
  },

  /**
   * List lab reports for a patient
   * GET /api/v1/patients/:patientId/lab-reports
   */
  async getPatientLabReports(patientId: string, params?: { status?: string; test_category?: string }) {
    const response = await apiClient.get(`/patients/${patientId}/lab-reports`, { params });
    return response.data;
  },

  /**
   * Get single lab report details
   * GET /api/v1/lab-reports/:reportId
   */
  async getLabReportDetails(reportId: string) {
    const response = await apiClient.get(`/lab-reports/${reportId}`);
    return response.data;
  },

  /**
   * Doctor review of lab report
   * PUT /api/v1/lab-reports/:reportId/review
   */
  async reviewLabReport(reportId: string, payload: LabReportReviewPayload) {
    const response = await apiClient.put(`/lab-reports/${reportId}/review`, payload);
    return response.data;
  },

  /**
   * List health checks (vitals & visits by nurses) for a patient
   * GET /api/v1/patients/:patientId/health-checks
   */
  async getPatientHealthChecks(patientId: string, params?: { status?: string }) {
    const response = await apiClient.get(`/patients/${patientId}/health-checks`, { params });
    return response.data;
  },

  /**
   * Doctor review of nurse vital check / health check readings
   * POST /api/v1/health-check-readings/:readingId/review
   */
  async reviewHealthCheck(readingId: string, payload: HealthCheckReviewPayload) {
    const response = await apiClient.post(`/health-check-readings/${readingId}/review`, payload);
    return response.data;
  },
};

export default clinicalRecordsApi;
