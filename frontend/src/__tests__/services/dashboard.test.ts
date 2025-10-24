import { describe, it, expect, vi } from 'vitest';
import { dashboardService } from '@/services/dashboard';
import { server } from '@/test/mocks/server';
import { http, HttpResponse } from 'msw';

describe('dashboardService', () => {
    describe('getStats', () => {
        it('should return mock data when VITE_USE_MOCK_DATA is true', async () => {
            vi.stubEnv('VITE_USE_MOCK_DATA', 'true');

            const result = await dashboardService.getStats();

            expect(result.skillsCount).toBe(1256);

            vi.unstubAllEnvs();
        });

        it('should make API call when VITE_USE_MOCK_DATA is false', async () => {
            vi.stubEnv('VITE_USE_MOCK_DATA', 'false');

            server.use(
                http.get('/api/v1/dashboard/stats', () => {
                    return HttpResponse.json({ skillsCount: 999 });
                })
            );

            const result = await dashboardService.getStats();

            expect(result.skillsCount).toBe(999);

            vi.unstubAllEnvs();
        });
    });

    describe('getRecentAgents', () => {
        it('should return mock data when VITE_USE_MOCK_DATA is true', async () => {
            vi.stubEnv('VITE_USE_MOCK_DATA', 'true');

            const result = await dashboardService.getRecentAgents();

            expect(result.agents).toHaveLength(5);
            expect(result.agents[0].name).toBe('X Data Analyzer Agent');

            vi.unstubAllEnvs();
        });

        it('should make API call when VITE_USE_MOCK_DATA is false', async () => {
            vi.stubEnv('VITE_USE_MOCK_DATA', 'false');

            server.use(
                http.get('/api/v1/agents/recent', () => {
                    return HttpResponse.json({
                        agents: [
                            {
                                id: 'test-1',
                                name: 'API Test Agent',
                                description: 'Test agent from API',
                                type: 'agent',
                                lastUpdated: '2025-10-24T10:30:00Z',
                                createdAt: '2025-10-20T08:00:00Z',
                                status: 'active'
                            }
                        ]
                    });
                })
            );

            const result = await dashboardService.getRecentAgents();

            expect(result.agents).toHaveLength(1);
            expect(result.agents[0].name).toBe('API Test Agent');

            vi.unstubAllEnvs();
        });
    });
});
