import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App', () => {
  it('renders account activity screen', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /account activity/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/everyday checking/i)).toBeInTheDocument();
    expect(
      screen.getByRole('textbox', { name: /search transactions/i }),
    ).toBeInTheDocument();
  });
});
