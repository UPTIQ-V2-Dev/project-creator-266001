import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeAll, afterAll } from 'vitest';
import { server } from './mocks/server';
import { act } from 'react';

// Fix React.act compatibility issue with React 19
// @ts-expect-error - Polyfill for React Testing Library compatibility
globalThis.React = { act };

// MSW Setup
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

// Cleanup after each test case
afterEach(() => {
    cleanup();
});
