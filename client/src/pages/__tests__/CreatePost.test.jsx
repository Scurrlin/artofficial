import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import toast from 'react-hot-toast';
import CreatePost from '../CreatePost';

vi.mock('react-hot-toast', () => ({
  default: { success: vi.fn(), error: vi.fn() },
}));

vi.mock('lottie-react', () => ({
  Lottie: () => <div data-testid="lottie-mock" />,
}));

const renderCreatePost = (props = {}) =>
  render(
    <MemoryRouter>
      <CreatePost {...props} />
    </MemoryRouter>,
  );

const fillName = async (user, name = 'Alice') => {
  await user.type(screen.getByLabelText(/your name/i), name);
};

describe('CreatePost', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the prompt textarea and Generate button', () => {
    renderCreatePost();

    expect(screen.getByPlaceholderText(/enter your prompt/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^generate$/i })).toBeInTheDocument();
  });

  it('shows a name error when name is empty', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const user = userEvent.setup();

    renderCreatePost();
    await user.click(screen.getByRole('button', { name: /^generate$/i }));

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(toast.error).toHaveBeenCalledWith('Please enter your name');
  });

  it('does not call API when prompt is empty', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const user = userEvent.setup();

    renderCreatePost();
    await fillName(user);
    await user.click(screen.getByRole('button', { name: /^generate$/i }));

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(toast.error).toHaveBeenCalledWith('Please provide a prompt');
  });

  it('calls API and displays image on success', async () => {
    const mockBase64 = 'iVBORw0KGgoAAAANSUhEUg';

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ photo: mockBase64 }),
    });

    const user = userEvent.setup();
    renderCreatePost();

    await fillName(user);
    await user.type(screen.getByPlaceholderText(/enter your prompt/i), 'A neon phoenix');
    await user.click(screen.getByRole('button', { name: /^generate$/i }));

    const img = await screen.findByAltText('A neon phoenix');
    expect(img).toHaveAttribute('src', `data:image/png;base64,${mockBase64}`);
  });

  it('shares an image with the model and prompt that made it', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ photo: 'iVBORw0KGgoAAAANSUhEUg' }),
    });
    const onShared = vi.fn();
    const user = userEvent.setup();
    const page = (selectedModel) => (
      <MemoryRouter>
        <CreatePost selectedModel={selectedModel} onShared={onShared} />
      </MemoryRouter>
    );

    const { rerender } = render(page('flux-3.1'));
    await fillName(user);
    await user.type(screen.getByPlaceholderText(/enter your prompt/i), 'A neon phoenix');
    await user.click(screen.getByRole('button', { name: /^generate$/i }));
    await screen.findByAltText('A neon phoenix');

    rerender(page('nano-banana-3'));
    await user.click(screen.getByRole('button', { name: /surprise me/i }));
    expect(screen.getByAltText('A neon phoenix')).toBeInTheDocument();
    expect(onShared).not.toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: /add to feed/i }));

    await waitFor(() => expect(onShared).toHaveBeenCalledTimes(1));
    expect(JSON.parse(fetchSpy.mock.calls[1][1].body)).toMatchObject({
      model: 'flux-3.1',
      prompt: 'A neon phoenix',
    });
  });

  it('shows loading state while generating', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(() => new Promise(() => {}));

    const user = userEvent.setup();
    renderCreatePost();

    await fillName(user);
    await user.type(screen.getByPlaceholderText(/enter your prompt/i), 'A glowing skyline');
    await user.click(screen.getByRole('button', { name: /^generate$/i }));

    expect(await screen.findByRole('status')).toBeInTheDocument();
  });

  it('shows error toast on API failure', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
      json: () => Promise.resolve({ message: 'Server error' }),
    });

    const user = userEvent.setup();
    renderCreatePost();

    await fillName(user);
    await user.type(screen.getByPlaceholderText(/enter your prompt/i), 'A golden wolf');
    await user.click(screen.getByRole('button', { name: /^generate$/i }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Server error');
    });
  });

  it('disables Generate button while loading', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(() => new Promise(() => {}));

    const user = userEvent.setup();
    renderCreatePost();

    await fillName(user);
    await user.type(screen.getByPlaceholderText(/enter your prompt/i), 'Test prompt');
    await user.click(screen.getByRole('button', { name: /^generate$/i }));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /generating/i })).toBeDisabled();
    });
  });
});
