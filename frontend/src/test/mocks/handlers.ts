import { http, HttpResponse } from 'msw';
import { mockDashboardStats, mockRecentAgentsResponse } from './data';

export const handlers = [
    // Dashboard API endpoints
    http.get('/api/v1/dashboard/stats', () => {
        return HttpResponse.json(mockDashboardStats);
    }),

    http.get('/api/v1/agents/recent', () => {
        return HttpResponse.json(mockRecentAgentsResponse);
    }),

    // Error handlers for testing
    http.get('/api/v1/dashboard/stats-error', () => {
        return HttpResponse.error();
    }),

    http.get('/api/v1/agents/recent-error', () => {
        return HttpResponse.error();
    })
];
