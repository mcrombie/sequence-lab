import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { storageKey } from './state';

beforeEach(() => {
  window.localStorage.clear();
  window.location.hash = '';
  vi.stubGlobal('scrollTo', vi.fn());
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '');
  };
});
describe('essential learning behavior', () => {
  it('opens experiments without requiring quiz passes', async () => {
    render(<App />);
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Explore freely' }));
    expect(await screen.findByRole('heading', { name: 'Pick a lab bench.' })).toBeVisible();
    await user.click(screen.getByRole('button', { name: /EXPERIMENT 03.*Receptor Builder/ }));
    expect(
      await screen.findByRole('heading', { name: 'Build a little biological possibility.' }),
    ).toBeVisible();
  });
  it('rejects invalid DNA and explains mutation outcomes', async () => {
    window.location.hash = '#/module/dna/experiment';
    render(<App />);
    const input = await screen.findByLabelText(/Coding DNA/);
    fireEvent.change(input, { target: { value: 'ATGN' } });
    expect(screen.getByRole('alert')).toHaveTextContent('only A, C, G, and T');
    await userEvent.click(screen.getByRole('button', { name: 'One-base deletion' }));
    expect(screen.getByRole('heading', { name: /Frameshift:/ })).toBeVisible();
  });
  it('saves user-marked completion and restores it after remounting', async () => {
    window.location.hash = '#/module/dna/review';
    const view = render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Mark module complete' }));
    await waitFor(() =>
      expect(JSON.parse(localStorage.getItem(storageKey)!).completed).toEqual(['dna']),
    );
    view.unmount();
    render(<App />);
    expect(screen.getByRole('button', { name: 'Module marked complete' })).toBeVisible();
  });
  it('gives feedback for an incorrect answer and permits continuing', async () => {
    window.location.hash = '#/module/dna/review';
    render(<App />);
    const question = screen.getByRole('group', { name: /coding strand/ });
    await userEvent.click(within(question).getByRole('radio', { name: '5′–UACG–3′' }));
    expect(within(question).getByRole('status')).toHaveTextContent('complementary template');
    await userEvent.click(screen.getByRole('button', { name: 'Next: Adaptive immunity' }));
    expect(await screen.findByRole('heading', { name: 'An army of individuals' })).toBeVisible();
  });
  it('searches glossary definitions and closes the accessible dialog', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: /^Glossary$/ }));
    await userEvent.type(
      screen.getByRole('textbox', { name: 'Search glossary' }),
      'molecular identifier',
    );
    expect(screen.getByRole('dialog')).toBeVisible();
    expect(within(screen.getByRole('dialog')).getByRole('heading', { name: 'UMI' })).toBeVisible();
    await userEvent.click(screen.getByRole('button', { name: 'Close glossary' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
