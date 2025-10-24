import { describe, it, expect } from 'vitest';
import { renderWithProviders, screen } from '@/test/test-utils';
import { Sidebar } from '@/components/layout/Sidebar';

describe('Sidebar', () => {
    it('should display navigation menu items', () => {
        renderWithProviders(<Sidebar />);

        expect(screen.getByText('AI Workbench')).toBeInTheDocument();
        expect(screen.getByText('Dashboard')).toBeInTheDocument();
        expect(screen.getByText('App Builder')).toBeInTheDocument();
        expect(screen.getByText('Agent Builder')).toBeInTheDocument();
        expect(screen.getByText('Sales Library')).toBeInTheDocument();
        expect(screen.getByText('RAG')).toBeInTheDocument();
    });

    it('should highlight active route', () => {
        renderWithProviders(<Sidebar />);

        const dashboardLink = screen.getByRole('button', { name: /dashboard/i });
        expect(dashboardLink).toHaveClass('bg-primary');
    });

    it('should display model hub section', () => {
        renderWithProviders(<Sidebar />);

        expect(screen.getByText('Model Hub')).toBeInTheDocument();
        expect(screen.getByText('Security & Monitoring')).toBeInTheDocument();
        expect(screen.getByText('Config and Utils')).toBeInTheDocument();
        expect(screen.getByText('Insights')).toBeInTheDocument();
    });

    it('should display community section', () => {
        renderWithProviders(<Sidebar />);

        expect(screen.getByText('Join the Community')).toBeInTheDocument();
        expect(screen.getByText(/Share ideas, ask questions/)).toBeInTheDocument();
    });

    it('should display GitHub link in footer', () => {
        renderWithProviders(<Sidebar />);

        expect(screen.getByText('GitHub')).toBeInTheDocument();
    });
});
