export interface DashboardStats {
    skillsCount: number;
}

export interface Agent {
    id: string;
    name: string;
    description: string;
    type: 'agent' | 'app';
    lastUpdated: string;
    createdAt: string;
    status?: 'active' | 'inactive' | 'draft';
}

export interface RecentAgentsResponse {
    agents: Agent[];
}
