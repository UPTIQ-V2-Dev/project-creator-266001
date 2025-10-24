import { describe, it, expect, vi } from 'vitest';
import { renderWithProviders, screen, createMockAgent } from '@/test/test-utils';
import userEvent from '@testing-library/user-event';
import { AgentCard } from '@/components/common/AgentCard';

describe('AgentCard', () => {
    it('should display agent information correctly', () => {
        const mockAgent = createMockAgent({
            name: 'Test Agent',
            type: 'agent',
            status: 'active'
        });

        renderWithProviders(<AgentCard agent={mockAgent} />);

        expect(screen.getByText('Test Agent')).toBeInTheDocument();
        expect(screen.getByText('Agent')).toBeInTheDocument();
        expect(screen.getByText('active')).toBeInTheDocument();
    });

    it('should handle click events', async () => {
        const user = userEvent.setup();
        const onClickMock = vi.fn();
        const mockAgent = createMockAgent();

        renderWithProviders(
            <AgentCard
                agent={mockAgent}
                onClick={onClickMock}
            />
        );

        const card = screen.getByText('Mock Agent').closest('div');
        if (card) {
            await user.click(card);
        }
        expect(onClickMock).toHaveBeenCalledWith(mockAgent.id);
    });

    it('should display correct type for app', () => {
        const mockAgent = createMockAgent({
            type: 'app'
        });

        renderWithProviders(<AgentCard agent={mockAgent} />);

        expect(screen.getByText('App')).toBeInTheDocument();
    });

    it('should show dropdown menu when more options clicked', async () => {
        const user = userEvent.setup();
        const mockAgent = createMockAgent();

        renderWithProviders(<AgentCard agent={mockAgent} />);

        const moreButton = screen.getByRole('button', { name: /more options/i });
        await user.click(moreButton);

        expect(screen.getByText('Edit')).toBeInTheDocument();
        expect(screen.getByText('Duplicate')).toBeInTheDocument();
        expect(screen.getByText('Delete')).toBeInTheDocument();
    });

    it('should display last updated time', () => {
        const mockAgent = createMockAgent({
            lastUpdated: '2025-10-24T10:30:00Z'
        });

        renderWithProviders(<AgentCard agent={mockAgent} />);

        expect(screen.getByText(/Last updated/)).toBeInTheDocument();
    });
});
