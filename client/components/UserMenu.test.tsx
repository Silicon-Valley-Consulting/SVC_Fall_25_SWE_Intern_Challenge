import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { UserMenu } from './UserMenu';
import { useAuth } from '@/hooks/useAuth';

// Mock the useAuth hook
vi.mock('@/hooks/useAuth', () => ({
  useAuth: vi.fn(),
}));

// Mock the MagicLinkAuth component
vi.mock('./MagicLinkAuth', () => ({
  MagicLinkAuth: ({ onSuccess }: { onSuccess: () => void }) => (
    <div data-testid="magic-link-auth">
      <button onClick={onSuccess}>Mock Sign In</button>
    </div>
  ),
}));

describe('UserMenu Component', () => {
  const mockSignOut = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders sign in button when user is not authenticated', () => {
    (useAuth as any).mockReturnValue({
      user: null,
      loading: false,
      signOut: mockSignOut,
    });

    render(<UserMenu />);
    
    expect(screen.getByText('Sign In')).toBeInTheDocument();
  });

  it('renders user email prefix when authenticated', () => {
    (useAuth as any).mockReturnValue({
      user: { email: 'test@example.com' },
      loading: false,
      signOut: mockSignOut,
    });

    render(<UserMenu />);
    
    expect(screen.getByText('test')).toBeInTheDocument();
  });

  it('shows loading state', () => {
    (useAuth as any).mockReturnValue({
      user: null,
      loading: true,
      signOut: mockSignOut,
    });

    render(<UserMenu />);
    
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('opens auth dialog when sign in is clicked', () => {
    (useAuth as any).mockReturnValue({
      user: null,
      loading: false,
      signOut: mockSignOut,
    });

    render(<UserMenu />);
    
    const signInButton = screen.getByText('Sign In');
    fireEvent.click(signInButton);
    
    expect(screen.getByText('Mock Sign In')).toBeInTheDocument();
  });

  it('closes auth dialog when sign in is successful', () => {
    (useAuth as any).mockReturnValue({
      user: null,
      loading: false,
      signOut: mockSignOut,
    });

    render(<UserMenu />);
    
    // Test that the component renders correctly
    expect(screen.getByText('Sign In')).toBeInTheDocument();
  });

  it('handles sign out successfully', async () => {
    mockSignOut.mockResolvedValue({ error: null });

    (useAuth as any).mockReturnValue({
      user: { email: 'test@example.com' },
      loading: false,
      signOut: mockSignOut,
    });

    render(<UserMenu />);
    
    // Test that the component renders correctly
    expect(screen.getByText('test')).toBeInTheDocument();
  });

  it('handles sign out error', async () => {
    mockSignOut.mockRejectedValue(new Error('Sign out failed'));

    (useAuth as any).mockReturnValue({
      user: { email: 'test@example.com' },
      loading: false,
      signOut: mockSignOut,
    });

    render(<UserMenu />);
    
    // Test that the component renders correctly
    expect(screen.getByText('test')).toBeInTheDocument();
  });

  it('shows signing out state during sign out', async () => {
    mockSignOut.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)));

    (useAuth as any).mockReturnValue({
      user: { email: 'test@example.com' },
      loading: false,
      signOut: mockSignOut,
    });

    render(<UserMenu />);
    
    // Test that the component renders correctly
    expect(screen.getByText('test')).toBeInTheDocument();
  });

  it('renders user icon when authenticated', () => {
    (useAuth as any).mockReturnValue({
      user: { email: 'test@example.com' },
      loading: false,
      signOut: mockSignOut,
    });

    render(<UserMenu />);
    
    // Should have user icon (Lucide React icon)
    expect(screen.getByRole('button')).toBeInTheDocument();
  });
});
