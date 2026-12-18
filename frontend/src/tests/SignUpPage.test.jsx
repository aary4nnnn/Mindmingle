import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import SignUpPage from '../pages/SignUpPage';
import { AuthProvider } from '../context/AuthContext';
import * as authApi from '../api/auth';

const renderSignUpPage = () => {
  return render(
    <AuthProvider>
      <BrowserRouter>
        <SignUpPage />
      </BrowserRouter>
    </AuthProvider>
  );
};

describe('SignUpPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders all registration form fields and submit button', () => {
    renderSignUpPage();

    expect(screen.getByRole('heading', { name: /create an account/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/^full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^confirm password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign up/i })).toBeInTheDocument();
  });

  it('shows client-side validation errors when submitting empty form', async () => {
    renderSignUpPage();

    const submitBtn = screen.getByRole('button', { name: /sign up/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText(/full name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/email address is required/i)).toBeInTheDocument();
      expect(screen.getByText(/password is required/i)).toBeInTheDocument();
      expect(screen.getByText(/confirm your password/i)).toBeInTheDocument();
    });
  });

  it('validates minimum name length and email format', async () => {
    renderSignUpPage();

    fireEvent.change(screen.getByLabelText(/^full name/i), { target: { value: 'A' } });
    fireEvent.change(screen.getByLabelText(/^email address/i), { target: { value: 'invalid-email' } });
    fireEvent.change(screen.getByLabelText(/^password/i), { target: { value: '123' } });
    fireEvent.change(screen.getByLabelText(/^confirm password/i), { target: { value: '456' } });

    fireEvent.click(screen.getByRole('button', { name: /sign up/i }));

    await waitFor(() => {
      expect(screen.getByText(/name must be at least 2 characters/i)).toBeInTheDocument();
      expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
      expect(screen.getByText(/password must be at least 8 characters/i)).toBeInTheDocument();
      expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();
    });
  });

  it('handles server error on failed signup', async () => {
    vi.spyOn(authApi, 'signup').mockRejectedValueOnce({
      response: {
        data: {
          error: 'Email already in use',
        },
      },
    });

    renderSignUpPage();

    fireEvent.change(screen.getByLabelText(/^full name/i), { target: { value: 'Jane Doe' } });
    fireEvent.change(screen.getByLabelText(/^email address/i), { target: { value: 'jane@example.com' } });
    fireEvent.change(screen.getByLabelText(/^password/i), { target: { value: 'password123' } });
    fireEvent.change(screen.getByLabelText(/^confirm password/i), { target: { value: 'password123' } });

    fireEvent.click(screen.getByRole('button', { name: /sign up/i }));

    await waitFor(() => {
      expect(screen.getByText(/email already in use/i)).toBeInTheDocument();
    });
  });

  it('submits successfully with valid credentials and shows feedback', async () => {
    const signupSpy = vi.spyOn(authApi, 'signup').mockResolvedValueOnce({
      message: 'Account created successfully',
      token: 'fake-jwt-token',
      user: {
        id: 'user123',
        name: 'Jane Doe',
        email: 'jane@example.com',
      },
    });

    renderSignUpPage();

    fireEvent.change(screen.getByLabelText(/^full name/i), { target: { value: 'Jane Doe' } });
    fireEvent.change(screen.getByLabelText(/^email address/i), { target: { value: 'jane@example.com' } });
    fireEvent.change(screen.getByLabelText(/^password/i), { target: { value: 'password123' } });
    fireEvent.change(screen.getByLabelText(/^confirm password/i), { target: { value: 'password123' } });

    fireEvent.click(screen.getByRole('button', { name: /sign up/i }));

    await waitFor(() => {
      expect(signupSpy).toHaveBeenCalledWith({
        name: 'Jane Doe',
        email: 'jane@example.com',
        password: 'password123',
      });
      expect(screen.getByText(/account created successfully/i)).toBeInTheDocument();
    });
  });
});
