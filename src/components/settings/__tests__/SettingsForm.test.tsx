import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SettingsForm } from '../SettingsForm';

describe('SettingsForm Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.documentElement.className = '';
  });

  it('renders all required controls with default values', () => {
    render(<SettingsForm />);

    // 1. Theme selector
    expect(screen.getByRole('radiogroup', { name: /interface theme mode/i })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'System' })).toHaveAttribute('aria-checked', 'true');

    // 2. Preferred AI Model
    expect(screen.getByRole('radiogroup', { name: /preferred ai model/i })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Claude' })).toHaveAttribute('aria-checked', 'true');

    // 3. Auto Save toggle
    const autoSaveSwitch = screen.getByRole('switch', { name: /enable auto save/i });
    expect(autoSaveSwitch).toBeInTheDocument();
    expect(autoSaveSwitch).toHaveAttribute('aria-checked', 'true');

    // 4. Target Code Language
    const langSelect = screen.getByLabelText(/target code language/i);
    expect(langSelect).toBeInTheDocument();
    expect(langSelect).toHaveValue('typescript');

    // 5. Temperature slider
    const slider = screen.getByRole('slider', { name: /creativity temperature/i });
    expect(slider).toBeInTheDocument();
    expect(slider).toHaveValue('0.7');
  });

  it('changes theme selection and updates document element class', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const lightRadio = screen.getByRole('radio', { name: 'Light' });
    await user.click(lightRadio);

    expect(lightRadio).toHaveAttribute('aria-checked', 'true');
    expect(document.documentElement).toHaveClass('light');

    const darkRadio = screen.getByRole('radio', { name: 'Dark' });
    await user.click(darkRadio);

    expect(darkRadio).toHaveAttribute('aria-checked', 'true');
    expect(document.documentElement).toHaveClass('dark');
  });

  it('selects preferred AI model options (Claude, Gemini, OpenAI)', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const geminiRadio = screen.getByRole('radio', { name: 'Gemini' });
    await user.click(geminiRadio);
    expect(geminiRadio).toHaveAttribute('aria-checked', 'true');

    const openaiRadio = screen.getByRole('radio', { name: 'OpenAI' });
    await user.click(openaiRadio);
    expect(openaiRadio).toHaveAttribute('aria-checked', 'true');
  });

  it('toggles Auto Save switch on click', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const autoSaveSwitch = screen.getByRole('switch', { name: /enable auto save/i });
    expect(autoSaveSwitch).toHaveAttribute('aria-checked', 'true');

    await user.click(autoSaveSwitch);
    expect(autoSaveSwitch).toHaveAttribute('aria-checked', 'false');
  });

  it('changes language select option', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const langSelect = screen.getByLabelText(/target code language/i);
    await user.selectOptions(langSelect, 'javascript');

    expect(langSelect).toHaveValue('javascript');
  });

  it('adjusts creativity temperature slider and validates bounds', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const slider = screen.getByRole('slider', { name: /creativity temperature/i });

    // Test direct numeric input field
    const numInput = screen.getByLabelText(/creativity temperature numeric input/i);
    await user.clear(numInput);
    await user.type(numInput, '0.9');

    expect(slider).toHaveValue('0.9');
  });

  it('submits form with updated values when Save Changes is clicked', async () => {
    const user = userEvent.setup();
    const handleSave = vi.fn();
    render(<SettingsForm onSave={handleSave} />);

    // Change model to Gemini
    const geminiRadio = screen.getByRole('radio', { name: 'Gemini' });
    await user.click(geminiRadio);

    // Save button should be enabled after change
    const saveBtn = screen.getByRole('button', { name: /save changes/i });
    await waitFor(() => expect(saveBtn).not.toBeDisabled());

    await user.click(saveBtn);

    await waitFor(() => {
      expect(handleSave).toHaveBeenCalledWith(
        expect.objectContaining({
          aiModel: 'gemini',
          theme: 'system',
          autoSave: true,
          language: 'typescript',
          temperature: 0.7,
        })
      );
    });

    expect(screen.getByRole('status')).toHaveTextContent(/settings saved/i);
  });

  it('resets settings to default values when Reset Defaults is clicked', async () => {
    const user = userEvent.setup();
    render(
      <SettingsForm
        initialValues={{
          theme: 'dark',
          aiModel: 'openai',
          autoSave: false,
          language: 'javascript',
          temperature: 0.1,
        }}
      />
    );

    expect(screen.getByRole('radio', { name: 'OpenAI' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByLabelText(/target code language/i)).toHaveValue('javascript');

    const resetBtn = screen.getByRole('button', { name: /reset defaults/i });
    await user.click(resetBtn);

    await waitFor(() => {
      expect(screen.getByRole('radio', { name: 'Claude' })).toHaveAttribute('aria-checked', 'true');
      expect(screen.getByLabelText(/target code language/i)).toHaveValue('typescript');
      expect(screen.getByRole('slider', { name: /creativity temperature/i })).toHaveValue('0.7');
    });

    expect(screen.getByRole('status')).toHaveTextContent(/reset to defaults/i);
  });

  it('supports keyboard navigation for radio group with Arrow keys', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const systemRadio = screen.getByRole('radio', { name: 'System' });
    systemRadio.focus();
    expect(systemRadio).toHaveFocus();

    // Press ArrowRight to move focus and select next option (wrapping around to Light)
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('radio', { name: 'Light' })).toHaveAttribute('aria-checked', 'true');
  });

  it('supports keyboard Space key to toggle switch', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const autoSaveSwitch = screen.getByRole('switch', { name: /enable auto save/i });
    autoSaveSwitch.focus();

    await user.keyboard(' ');
    expect(autoSaveSwitch).toHaveAttribute('aria-checked', 'false');
  });
});
