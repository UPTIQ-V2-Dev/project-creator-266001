import type { PaginatedResponse } from '@/types/api';
import type { AuthResponse, User } from '@/types/user';
import type { Agent } from '@/types/agent';
import type { DashboardStats, RecentAgentsResponse } from '@/types/dashboard';

export const mockUser: User = {
    id: 1,
    email: 'user@example.com',
    name: 'John Doe',
    role: 'USER',
    isEmailVerified: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
};

export const mockAdminUser: User = {
    id: 2,
    email: 'admin@example.com',
    name: 'Jane Smith',
    role: 'ADMIN',
    isEmailVerified: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
};

export const mockUsers: User[] = [mockUser, mockAdminUser];

export const mockAuthResponse: AuthResponse = {
    user: mockUser,
    tokens: {
        access: {
            token: 'mock-access-token',
            expires: new Date(Date.now() + 15 * 60 * 1000).toISOString()
        },
        refresh: {
            token: 'mock-refresh-token',
            expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        }
    }
};

export const mockPaginatedUsers: PaginatedResponse<User> = {
    results: mockUsers,
    page: 1,
    limit: 10,
    totalPages: 1,
    totalResults: 2
};

export const mockDashboardStats: DashboardStats = {
    skillsCount: 1256
};

export const mockRecentAgents: Agent[] = [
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
    },
    {
        id: '4',
        name: 'Test Agent',
        description: 'Testing agent functionality',
        type: 'agent',
        lastUpdated: '2025-10-24T07:20:00Z',
        createdAt: '2025-10-17T16:45:00Z',
        status: 'draft'
    },
    {
        id: '5',
        name: 'Summary Provider Bot',
        description: 'Provides summaries of various content',
        type: 'agent',
        lastUpdated: '2025-10-23T18:30:00Z',
        createdAt: '2025-10-16T09:15:00Z',
        status: 'active'
    }
];

export const mockRecentAgentsResponse: RecentAgentsResponse = {
    agents: mockRecentAgents
};
