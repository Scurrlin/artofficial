import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Home from '../Home';

vi.mock('../../components', () => ({
  Card: ({ name, prompt, photo }) => (
    <div data-testid="card">
      <img src={photo} alt={prompt} />
      <p>{name}</p>
    </div>
  ),
  FormField: ({ name, placeholder, value, handleChange, labelName }) => (
    <div>
      <label htmlFor={name}>{labelName}</label>
      <input
        id={name}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
      />
    </div>
  ),
  ImageViewer: () => null,
  LogoTile: ({ iconLogo }) => <div data-testid="logo-tile" data-logo={iconLogo} />,
  ModelFilter: ({ onChange }) => (
    <button type="button" onClick={() => onChange('flux-3.1')}>FLUX 3.1</button>
  ),
  StatCard: ({ onRefresh, refreshing }) => (
    <button
      type="button"
      aria-label="Refresh feed"
      onClick={onRefresh}
      disabled={refreshing}
    >
      Refresh
    </button>
  ),
}));

vi.mock('../../components/Loader', () => ({
  default: () => <div role="status">Loading...</div>,
}));

const mockPosts = [
  { _id: '1', name: 'Alice', prompt: 'A sunset over mountains', photo: 'https://example.com/one.jpg' },
  { _id: '2', name: 'Bob', prompt: 'A neon cityscape', photo: 'https://example.com/two.jpg' },
];

describe('Home', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    window.__PREFETCH_POSTS__ = null;
  });

  it('renders cards from fetched post data', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ data: mockPosts }),
    });

    render(<Home stats={null} />);

    expect(await screen.findByAltText('A sunset over mountains')).toBeInTheDocument();
    expect(screen.getByAltText('A neon cityscape')).toBeInTheDocument();
    expect(screen.getAllByTestId('card')).toHaveLength(2);
  });

  it('shows empty state when there are no posts', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ data: [] }),
    });

    render(<Home stats={null} />);

    expect(await screen.findByText('No images yet')).toBeInTheDocument();
    expect(screen.getByTestId('logo-tile')).toHaveAttribute('data-logo', '/brand-logos/SC.svg');
  });

  it('says the images could not load when the feed request fails, even during a search', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({ ok: false, status: 500, statusText: 'Server Error' });

    render(<Home stats={null} />);

    expect(await screen.findByText("Couldn't load images")).toBeInTheDocument();
    expect(screen.getByTestId('logo-tile')).toHaveAttribute('data-logo', '/brand-logos/SC.svg');

    fireEvent.change(screen.getByLabelText('Search posts'), { target: { value: 'sunset' } });
    await new Promise((resolve) => setTimeout(resolve, 600));
    expect(screen.getByText("Couldn't load images")).toBeInTheDocument();
  });

  it("shows the selected model's logo when that model has no posts", async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ data: mockPosts }),
    });

    render(<Home stats={null} />);
    fireEvent.click(await screen.findByRole('button', { name: 'FLUX 3.1' }));

    expect(screen.getByText('No images yet')).toBeInTheDocument();
    expect(screen.getByTestId('logo-tile')).toHaveAttribute('data-logo', '/brand-logos/black-forest-labs.svg');
  });

  it('keeps the feed up until search results are in', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ data: mockPosts }),
    });

    render(<Home stats={null} />);
    await screen.findAllByTestId('card');
    fireEvent.change(screen.getByLabelText('Search posts'), { target: { value: 'zzz' } });

    expect(screen.getAllByTestId('card')).toHaveLength(2);
    expect(await screen.findByText('No results found')).toBeInTheDocument();
    expect(screen.queryByText(/showing results for/i)).not.toBeInTheDocument();
  });

  // 600ms: the search runs before the posts arrive. 0ms: it is still waiting to run when they do.
  it.each([600, 0])('finds matches when the search was typed %ims before the feed loaded', async (wait) => {
    let sendPosts;
    vi.spyOn(globalThis, 'fetch').mockReturnValueOnce(new Promise((resolve) => {
      sendPosts = () => resolve({ ok: true, json: () => Promise.resolve({ data: mockPosts }) });
    }));

    render(<Home stats={null} />);
    fireEvent.change(screen.getByLabelText('Search posts'), { target: { value: 'sunset' } });
    await new Promise((resolve) => setTimeout(resolve, wait));
    sendPosts();

    expect(await screen.findByText(/showing results for/i)).toBeInTheDocument();
    expect(screen.getAllByTestId('card')).toHaveLength(1);
    expect(screen.getByAltText('A sunset over mountains')).toBeInTheDocument();
  });

  it('does not crash on malformed post data', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          data: [
            { _id: '1', name: 'Good', prompt: 'A valid prompt', photo: 'https://example.com/good.jpg' },
            { _id: '2' },
          ],
        }),
    });

    render(<Home stats={null} />);

    await waitFor(() => {
      expect(screen.getAllByTestId('card')).toHaveLength(2);
    });

    expect(screen.getByAltText('A valid prompt')).toBeInTheDocument();
  });

  it('refetches posts when the refresh button is clicked', async () => {
    const onRefreshStats = vi.fn();
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ data: mockPosts }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: () =>
          Promise.resolve({
            data: [
              ...mockPosts,
              { _id: '3', name: 'Cara', prompt: 'A new image', photo: 'https://example.com/three.jpg' },
            ],
          }),
      });

    render(
      <Home
        stats={{ imageCount: 2, userCount: 2 }}
        onRefreshStats={onRefreshStats}
      />
    );

    expect(await screen.findByAltText('A sunset over mountains')).toBeInTheDocument();
    expect(screen.getAllByTestId('card')).toHaveLength(2);

    fireEvent.click(screen.getByRole('button', { name: /refresh feed/i }));

    expect(await screen.findByAltText('A new image')).toBeInTheDocument();
    expect(screen.getAllByTestId('card')).toHaveLength(3);
    expect(fetchSpy).toHaveBeenCalledTimes(2);
    expect(onRefreshStats).toHaveBeenCalledTimes(1);
  });
});
