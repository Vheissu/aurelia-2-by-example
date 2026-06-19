import { describe, it, expect } from 'vitest';
import { createFixture } from '@aurelia/testing';
import { TextField } from '../src/components/text-field';

describe('text-field', () => {
  it('renders the label and reflects typing back to the model', async () => {
    const { appHost, component, assertText } = await createFixture(
      '<text-field label="Name" value.bind="name"></text-field>',
      { name: '' },
      [TextField],
    ).started;

    assertText('Name', { compact: true });

    const input = appHost.querySelector('input')!;
    input.value = 'Ada';
    input.dispatchEvent(new Event('change'));

    expect(component.name).toBe('Ada');
  });

  it('shows the error instead of the hint when an error is present', async () => {
    const { appHost } = await createFixture(
      '<text-field label="Email" hint="optional" error="required"></text-field>',
      {},
      [TextField],
    ).started;

    const text = appHost.textContent ?? '';
    expect(text).toContain('required');
    expect(text).not.toContain('optional');
  });
});
