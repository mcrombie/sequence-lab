import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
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
afterEach(() => vi.restoreAllMocks());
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
  it('offers inline definitions without leaving the walkthrough', async () => {
    window.location.hash = '#/module/dna/learn';
    render(<App />);
    const user = userEvent.setup();
    await user.click(await screen.findByRole('button', { name: 'Next: DNA letters' }));
    const term = screen.getByRole('button', { name: 'Define DNA' });
    await user.click(term);
    expect(term).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(/A molecule that stores genetic information/)).toBeVisible();
    await user.keyboard('{Escape}');
    expect(term).toHaveAttribute('aria-expanded', 'false');
    expect(
      screen.getByRole('heading', { name: 'Four letters, in a particular order.' }),
    ).toBeVisible();
    expect(screen.queryByLabelText(/Coding DNA/)).not.toBeInTheDocument();
  });
  it('keeps a prediction, edit, and exact walkthrough step across pause and remount', async () => {
    window.location.hash = '#/module/dna/learn';
    const view = render(<App />);
    const user = userEvent.setup();
    await user.click(await screen.findByRole('button', { name: /One small change/ }));
    await user.click(screen.getByRole('radio', { name: 'The chain will change' }));
    await user.click(screen.getByRole('button', { name: 'Change A to G' }));
    expect(screen.getByRole('status')).toHaveTextContent(
      'The DNA changed. The chain stayed the same.',
    );
    await user.click(screen.getByRole('button', { name: 'Try A to C instead' }));
    expect(screen.getByRole('status')).toHaveTextContent('1 building block changed');
    await user.click(screen.getByRole('button', { name: 'Pause here' }));
    view.unmount();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Continue your journey' }));
    expect(
      await screen.findByRole('heading', { name: 'What will one changed letter do?' }),
    ).toBeVisible();
    expect(screen.getByRole('status')).toHaveTextContent('1 building block changed');
    expect(JSON.parse(localStorage.getItem(storageKey)!).dnaGuide).toMatchObject({
      step: 4,
      prediction: 'different',
      changedBase: 'C',
    });
  });
  it('resumes full lessons and the editable workbench without resetting them', async () => {
    window.location.hash = '#/module/dna/notes';
    const user = userEvent.setup();
    const view = render(<App />);
    await user.click(screen.getByRole('button', { name: 'Mark read & next lesson' }));
    expect(screen.getByRole('heading', { name: 'Two strands, four bases' })).toBeVisible();
    view.unmount();
    const next = render(<App />);
    expect(screen.getByRole('heading', { name: 'Two strands, four bases' })).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Open workbench' }));
    fireEvent.change(await screen.findByLabelText(/Coding DNA/), {
      target: { value: 'ATGGACTAA' },
    });
    await user.selectOptions(screen.getByRole('combobox', { name: 'Reading frame' }), '1');
    await user.click(screen.getByRole('button', { name: 'Sequence Lab home' }));
    next.unmount();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Continue your journey' }));
    expect(await screen.findByLabelText(/Coding DNA/)).toHaveValue('ATGGACTAA');
    expect(screen.getByRole('combobox', { name: 'Reading frame' })).toHaveValue('1');
    await user.click(screen.getByRole('button', { name: 'Reset experiment' }));
    expect(screen.getByRole('combobox', { name: 'Reading frame' })).toHaveValue('0');
  });
  it('continues the walkthrough when browser storage cannot be written', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage unavailable');
    });
    window.location.hash = '#/module/dna/learn';
    render(<App />);
    await userEvent.click(await screen.findByRole('button', { name: 'Next: DNA letters' }));
    expect(
      screen.getByRole('heading', { name: 'Four letters, in a particular order.' }),
    ).toBeVisible();
    expect(screen.getByText('Session progress only')).toBeVisible();
  });
});
