import { describe, it, expect, vi } from 'vitest';
import { renderWithProviders, screen } from '@/test/test-utils';
import userEvent from '@testing-library/user-event';
import { WelcomeCard } from '@/components/common/WelcomeCard';

// Mock console.log to avoid noise in tests
const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

describe('WelcomeCard', () => {
    it('should display welcome message', () => {
        renderWithProviders(<WelcomeCard />);

        expect(screen.getByText('Welcome to Uptiq AI Workbench!')).toBeInTheDocument();
        expect(screen.getByText(/Take a quick tour of Uptiq AI Workbench/)).toBeInTheDocument();
    });

    it('should display play tutorial button', () => {
        renderWithProviders(<WelcomeCard />);

        const playButton = screen.getByRole('button', { name: /play tutorial/i });
        expect(playButton).toBeInTheDocument();
    });

    it('should handle play tutorial click', async () => {
        const user = userEvent.setup();
        renderWithProviders(<WelcomeCard />);

        const playButton = screen.getByRole('button', { name: /play tutorial/i });
        await user.click(playButton);

        expect(consoleSpy).toHaveBeenCalledWith('Playing tutorial video');
    });

    afterAll(() => {
        consoleSpy.mockRestore();
    });
});
