import { api } from '@/lib/api';
import { mockApiDelay } from '@/lib/utils';
import { mockDashboardStats, mockRecentAgentsResponse } from '@/data/mockData';
import type { DashboardStats, RecentAgentsResponse } from '@/types/dashboard';

export const dashboardService = {
    getStats: async (): Promise<DashboardStats> => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: getStats ---');
            await mockApiDelay();
            return mockDashboardStats;
        }
        const response = await api.get('/dashboard/stats');
        return response.data;
    },

    getRecentAgents: async (): Promise<RecentAgentsResponse> => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: getRecentAgents ---');
            await mockApiDelay();
            return mockRecentAgentsResponse;
        }
        const response = await api.get('/agents/recent');
        return response.data;
    }
};
