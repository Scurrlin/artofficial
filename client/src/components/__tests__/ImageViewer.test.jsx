import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ImageViewer from '../ImageViewer';

vi.mock('react-hot-toast', () => ({
  default: { success: vi.fn(), error: vi.fn() },
}));

const posts = [
  { _id: '1', name: 'Alice', prompt: 'A sunset over mountains', photo: 'https://example.com/one.jpg', modelId: 'flux-2' },
  { _id: '2', name: 'Bob', prompt: '{"scene":"A neon cityscape"}', photo: 'https://example.com/two.jpg', modelId: 'dall-e-3' },
];

const setup = async (props) => {
  const onClose = vi.fn();
  render(
    <>
      <header><button type="button">Back to Top</button></header>
      <ImageViewer posts={posts} startId="1" onClose={onClose} {...props} />
    </>,
  );
  await waitFor(() => expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus());
  await Promise.resolve();
  return onClose;
};

describe('ImageViewer', () => {
  it('shows the image with its full prompt, artist and model', async () => {
    await setup();
    expect(screen.getByAltText('A sunset over mountains')).toHaveAttribute('src', 'https://example.com/one.jpg');
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('FLUX.2 Pro')).toBeInTheDocument();
  });

  it('steps with the arrow keys, wraps around, and lays out JSON prompts', async () => {
    await setup();
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(await screen.findByText('Bob')).toBeInTheDocument();
    expect(screen.getByText(/"scene": "A neon cityscape"/)).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(await screen.findByText('Alice')).toBeInTheDocument();
  });

  it('closes on Escape and on a click in the site header', async () => {
    const onClose = await setup();
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));
    fireEvent.click(screen.getByText('Back to Top'));
    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(2));
  });

  it('skips an image that will not load, and closes when none will', async () => {
    const onClose = await setup();
    fireEvent.error(screen.getByAltText('A sunset over mountains'));
    expect(await screen.findByText('Bob')).toBeInTheDocument();
    fireEvent.error(screen.getByAltText(/neon cityscape/));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('opens an image from the ones up next', async () => {
    const third = { _id: '3', name: 'Cleo', prompt: 'A red kite', photo: 'https://example.com/three.jpg', modelId: 'flux-2' };
    await setup({ posts: [...posts, third] });
    expect(screen.getAllByRole('button', { name: /^Up next/ })).toHaveLength(2);
    const kite = screen.getByRole('button', { name: 'Up next: A red kite' });
    kite.focus();
    fireEvent.click(kite);
    expect(await screen.findByText('Cleo')).toBeInTheDocument();
    expect(kite).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Up next: A sunset over mountains' })).toBeInTheDocument();
  });

  it('hides the arrows for a single image', async () => {
    await setup({ posts: [posts[0]] });
    expect(screen.queryByRole('button', { name: 'Next image' })).not.toBeInTheDocument();
  });
});
