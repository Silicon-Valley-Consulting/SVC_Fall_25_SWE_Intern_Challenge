import { beforeAll, afterEach, afterAll, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';
import '@testing-library/jest-dom';

// Mock fetch globally
global.fetch = vi.fn();

// Mock server for API calls
export const mockServer = setupServer(
  // Mock API endpoints
  http.get('/api/ping', () => {
    return HttpResponse.json({ message: 'test ping' });
  }),
  
  http.get('/api/demo', () => {
    return HttpResponse.json({ message: 'Hello from demo endpoint!' });
  }),
  
  http.post('/api/check-user-exists', () => {
    return HttpResponse.json({ userExists: false });
  }),
  
  http.post('/api/social-qualify-form', () => {
    return HttpResponse.json({ success: true, userId: 'test-user-id' });
  }),
  
  http.post('/api/contractor-request', () => {
    return HttpResponse.json({ success: true, contractorId: 'test-contractor-id' });
  }),
);

// Global test setup
beforeAll(() => {
  // Start the mock server
  mockServer.listen({ onUnhandledRequest: 'bypass' });
});

afterEach(() => {
  // Clean up DOM after each test
  cleanup();
  
  // Reset MSW handlers
  mockServer.resetHandlers();
});

afterAll(() => {
  // Close mock server
  mockServer.close();
});
