import apiClient from '../client/apiClient';

export interface CreateTicketPayload {
  category: 'technical' | 'billing' | 'booking' | 'complaint' | 'feedback' | 'other';
  priority?: 'low' | 'medium' | 'high';
  subject: string;
  description: string;
  booking_id?: string;
  attachments?: Array<{
    file_url: string;
    file_type?: string;
  }>;
}

export const supportApi = {
  /**
   * Create new support ticket
   * POST /api/v1/support/tickets
   */
  async createTicket(payload: CreateTicketPayload) {
    const response = await apiClient.post('/support/tickets', payload);
    return response.data;
  },

  /**
   * List tickets created by doctor
   * GET /api/v1/support/tickets
   */
  async getTickets(params?: {
    status?: 'open' | 'in_progress' | 'resolved' | 'closed' | 'all';
    category?: string;
    page?: number;
    limit?: number;
  }) {
    const response = await apiClient.get('/support/tickets', { params });
    return response.data;
  },

  /**
   * Get ticket details with conversation thread
   * GET /api/v1/support/tickets/:ticketId
   */
  async getTicketDetails(ticketId: string) {
    const response = await apiClient.get(`/support/tickets/${ticketId}`);
    return response.data;
  },

  /**
   * Append message to ticket conversation
   * POST /api/v1/support/tickets/:ticketId/messages
   */
  async addTicketMessage(ticketId: string, payload: { message: string; attachments?: any[] }) {
    const response = await apiClient.post(`/support/tickets/${ticketId}/messages`, payload);
    return response.data;
  },

  /**
   * Close support ticket
   * PUT /api/v1/support/tickets/:ticketId/close
   */
  async closeTicket(ticketId: string, payload?: { feedback?: string; rating?: number }) {
    const response = await apiClient.put(`/support/tickets/${ticketId}/close`, payload);
    return response.data;
  },
};

export default supportApi;
