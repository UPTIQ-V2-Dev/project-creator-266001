import { describe, it, expect } from 'vitest';
import { renderWithProviders, screen } from '@/test/test-utils';
import { SkillCard } from '@/components/common/SkillCard';

describe('SkillCard', () => {
    it('should display skill count correctly', () => {
        renderWithProviders(<SkillCard count={1256} />);

        expect(screen.getByText('1,256')).toBeInTheDocument();
        expect(screen.getByText('Skills and Counting')).toBeInTheDocument();
    });

    it('should format large numbers with commas', () => {
        renderWithProviders(<SkillCard count={123456} />);

        expect(screen.getByText('123,456')).toBeInTheDocument();
    });

    it('should handle zero count', () => {
        renderWithProviders(<SkillCard count={0} />);

        expect(screen.getByText('0')).toBeInTheDocument();
        expect(screen.getByText('Skills and Counting')).toBeInTheDocument();
    });
});
