import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';

const CSV = 'name,qty\nSoap,3\nShampoo,12\n';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('App', () => {
  it('shows the upload screen with no dataset loaded', () => {
    render(<App />);
    expect(screen.getByText('Start with a CSV file')).toBeInTheDocument();
  });

  it('loads the sample dataset and renders it as a table', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, text: async () => CSV })));
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /shampoo shelf sample/i }));

    expect(await screen.findByText('Shampoo')).toBeInTheDocument();
    expect(screen.getByText('Soap')).toBeInTheDocument();
    expect(screen.getByText('shampoo_share_of_shelf.csv')).toBeInTheDocument();
  });

  it('surfaces an error message for a bad sample fetch', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false })));
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /shampoo shelf sample/i }));

    expect(await screen.findByText(/could not be found/i)).toBeInTheDocument();
  });
});
