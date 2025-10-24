export interface Agent {
    id: string;
    name: string;
    description: string;
    type: 'agent' | 'app';
    lastUpdated: string;
    createdAt: string;
    capabilities?: string[];
    guidelines?: string;
    status?: 'active' | 'inactive' | 'draft';
}

export interface CreateAgentInput {
    name: string;
    description: string;
    type: 'agent' | 'app';
    capabilities?: string[];
    guidelines?: string;
}

export interface UpdateAgentInput extends Partial<CreateAgentInput> {
    id: string;
}
