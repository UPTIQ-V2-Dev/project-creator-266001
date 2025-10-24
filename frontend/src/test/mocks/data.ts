import type { Agent } from '@/types/agent';
import type { DashboardStats, RecentAgentsResponse } from '@/types/dashboard';

export const mockDashboardStats: DashboardStats = {
    skillsCount: 1256
};

export const mockAgents: Agent[] = [
    {
        id: '1',
        name: 'X Data Analyzer Agent',
        description: 'Analyzes X (Twitter) data patterns',
        type: 'agent',
        lastUpdated: '2025-10-24T10:30:00Z',
        createdAt: '2025-10-20T08:00:00Z',
        status: 'active'
    },
    {
        id: '2',
        name: 'Webscraping Data Scraper',
        description: 'Scrapes web data from various sources',
        type: 'agent',
        lastUpdated: '2025-10-24T09:15:00Z',
        createdAt: '2025-10-19T14:20:00Z',
        status: 'active'
    },
    {
        id: '3',
        name: 'Resume Data Extractor',
        description: 'Extracts structured data from resumes',
        type: 'agent',
        lastUpdated: '2025-10-24T08:45:00Z',
        createdAt: '2025-10-18T11:30:00Z',
        status: 'active'
    }
];

export const mockRecentAgentsResponse: RecentAgentsResponse = {
    agents: mockAgents
};
