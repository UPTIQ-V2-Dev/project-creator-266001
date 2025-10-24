import { renderWithProviders, screen, waitFor } from '@/test/test-utils';
import { describe, it, expect } from 'vitest';
import { App } from '../App';

describe('App', () => {
    it('should render without crashing', async () => {
        renderWithProviders(<App />);

        // Wait for the dashboard to load
        await waitFor(() => {
            expect(screen.getByText('Hello, Sagar Test')).toBeInTheDocument();
        });

        expect(screen.getByText('AI Workbench')).toBeInTheDocument();
    });
});
