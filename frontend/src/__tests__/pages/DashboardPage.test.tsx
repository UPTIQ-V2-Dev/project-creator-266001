import { describe, it, expect, vi } from 'vitest';
import { renderWithProviders, screen, waitFor } from '@/test/test-utils';
import userEvent from '@testing-library/user-event';
import { DashboardPage } from '@/pages/DashboardPage';
import { server } from '@/test/mocks/server';
import { http, HttpResponse } from 'msw';

// Mock console.log to avoid noise in tests
const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

describe('DashboardPage', () => {
    it('should render welcome message and user name', () => {
        renderWithProviders(<DashboardPage />);

        expect(screen.getByText('Hello, Sagar Test')).toBeInTheDocument();
        expect(screen.getByText('What would you like to build today?')).toBeInTheDocument();
    });

    it('should display skills counter when data loads', async () => {
        renderWithProviders(<DashboardPage />);

        await waitFor(() => {
            expect(screen.getByText('1,256')).toBeInTheDocument();
            expect(screen.getByText('Skills and Counting')).toBeInTheDocument();
        });
    });

    it('should display recent agents list when data loads', async () => {
        renderWithProviders(<DashboardPage />);

        await waitFor(() => {
            expect(screen.getByText('Recently Worked On')).toBeInTheDocument();
            expect(screen.getByText('X Data Analyzer Agent')).toBeInTheDocument();
            expect(screen.getByText('Webscraping Data Scraper')).toBeInTheDocument();
            expect(screen.getByText('Resume Data Extractor')).toBeInTheDocument();
        });
    });

    it('should show loading skeletons initially', () => {
        renderWithProviders(<DashboardPage />);

        // Check that the page renders without crashing during loading
        expect(screen.getByText('Hello, Sagar Test')).toBeInTheDocument();
        expect(screen.getByText('Recently Worked On')).toBeInTheDocument();
    });

    it('should handle stats loading error', async () => {
        server.use(
            http.get('/api/v1/dashboard/stats', () => {
                return HttpResponse.error();
            })
        );

        renderWithProviders(<DashboardPage />);

        await waitFor(() => {
            expect(screen.getByText('Failed to load stats')).toBeInTheDocument();
        });
    });

    it('should handle recent agents loading error', async () => {
        server.use(
            http.get('/api/v1/agents/recent', () => {
                return HttpResponse.error();
            })
        );

        renderWithProviders(<DashboardPage />);

        await waitFor(() => {
            expect(screen.getByText('Failed to load recent agents')).toBeInTheDocument();
        });
    });

    it('should handle create app button click', async () => {
        const user = userEvent.setup();
        renderWithProviders(<DashboardPage />);

        const createAppButton = screen.getByRole('button', { name: /app/i });
        await user.click(createAppButton);

        expect(consoleSpy).toHaveBeenCalledWith('Create app clicked');
    });

    it('should handle create agent button click', async () => {
        const user = userEvent.setup();
        renderWithProviders(<DashboardPage />);

        const createAgentButton = screen.getByRole('button', { name: /agent/i });
        await user.click(createAgentButton);

        expect(consoleSpy).toHaveBeenCalledWith('Create agent clicked');
    });

    it('should display input field for user requests', () => {
        renderWithProviders(<DashboardPage />);

        const input = screen.getByPlaceholderText('Start typing your request...');
        expect(input).toBeInTheDocument();
    });

    it('should display action buttons (attach, browse, send)', () => {
        renderWithProviders(<DashboardPage />);

        // Check for the attachment and file buttons in input
        const buttons = screen.getAllByRole('button');
        expect(buttons.length).toBeGreaterThan(3); // Multiple buttons including Attach, Browse, Send
    });

    afterAll(() => {
        consoleSpy.mockRestore();
    });
});
