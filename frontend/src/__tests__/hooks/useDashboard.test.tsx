import { describe, it, expect } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useDashboardStats, useRecentAgents } from '@/hooks/useDashboard';
import { server } from '@/test/mocks/server';
import { http, HttpResponse } from 'msw';
import type { ReactNode } from 'react';

const createWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false
            }
        }
    });

    const Wrapper = ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
    return Wrapper;
};

describe('useDashboardStats', () => {
    it('should fetch dashboard stats successfully', async () => {
        const { result } = renderHook(() => useDashboardStats(), {
            wrapper: createWrapper()
        });

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true);
        });

        expect(result.current.data?.skillsCount).toBe(1256);
    });

    it('should handle error state', async () => {
        server.use(
            http.get('/api/v1/dashboard/stats', () => {
                return HttpResponse.error();
            })
        );

        const { result } = renderHook(() => useDashboardStats(), {
            wrapper: createWrapper()
        });

        await waitFor(() => {
            expect(result.current.isError).toBe(true);
        });
    });

    it('should start in loading state', () => {
        const { result } = renderHook(() => useDashboardStats(), {
            wrapper: createWrapper()
        });

        expect(result.current.isLoading).toBe(true);
        expect(result.current.data).toBeUndefined();
    });
});

describe('useRecentAgents', () => {
    it('should fetch recent agents successfully', async () => {
        const { result } = renderHook(() => useRecentAgents(), {
            wrapper: createWrapper()
        });

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true);
        });

        expect(result.current.data?.agents).toHaveLength(5);
        expect(result.current.data?.agents[0].name).toBe('X Data Analyzer Agent');
    });

    it('should handle error state', async () => {
        server.use(
            http.get('/api/v1/agents/recent', () => {
                return HttpResponse.error();
            })
        );

        const { result } = renderHook(() => useRecentAgents(), {
            wrapper: createWrapper()
        });

        await waitFor(() => {
            expect(result.current.isError).toBe(true);
        });
    });

    it('should start in loading state', () => {
        const { result } = renderHook(() => useRecentAgents(), {
            wrapper: createWrapper()
        });

        expect(result.current.isLoading).toBe(true);
        expect(result.current.data).toBeUndefined();
    });
});
