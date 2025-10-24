import { render } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from 'next-themes';
import type { ReactElement } from 'react';
import type { Agent } from '@/types/agent';
import type { DashboardStats } from '@/types/dashboard';

export const createQueryClient = () => {
    return new QueryClient({
        defaultOptions: {
            queries: {
                retry: false
            },
            mutations: {
                retry: false
            }
        }
    });
};

interface ProvidersProps {
    children: React.ReactNode;
}

const AllTheProviders = ({ children }: ProvidersProps) => {
    const queryClient = createQueryClient();

    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider
                attribute='class'
                defaultTheme='light'
            >
                <BrowserRouter>{children}</BrowserRouter>
            </ThemeProvider>
        </QueryClientProvider>
    );
};

export const renderWithProviders = (ui: ReactElement, options = {}) => {
    return render(ui, {
        wrapper: AllTheProviders,
        ...options
    });
};

// Mock data generators
export const createMockAgent = (overrides: Partial<Agent> = {}): Agent => ({
    id: 'mock-agent-1',
    name: 'Mock Agent',
    description: 'A mock agent for testing',
    type: 'agent',
    lastUpdated: '2025-10-24T10:30:00Z',
    createdAt: '2025-10-20T08:00:00Z',
    status: 'active',
    ...overrides
});

export const createMockDashboardStats = (overrides: Partial<DashboardStats> = {}): DashboardStats => ({
    skillsCount: 1256,
    ...overrides
});

export * from '@testing-library/react';
