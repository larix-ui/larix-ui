import {
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { useNumberText } from './InputNumber.hooks';

type TestComponentProps = {
  defaultValue?: number;
  onChange?: (value: number | undefined) => void;
  value?: number;
};

const TestComponent = (props: TestComponentProps) => {
  const numberTextProps = useNumberText(props);
  return <input data-testid="input" {...numberTextProps} />;
};

const getInput = (): HTMLInputElement => screen.getByTestId('input');

describe('useNumberText', () => {
  afterEach(() => {
    cleanup();
  });

  it('should show the default value.', () => {
    render(<TestComponent defaultValue={3} />);
    expect(getInput().value).toBe('3');
  });

  it('should show the value.', () => {
    render(<TestComponent value={5} />);
    expect(getInput().value).toBe('5');
  });

  it('should report the typed number.', () => {
    const onChange = vi.fn();
    render(<TestComponent onChange={onChange} />);
    fireEvent.change(getInput(), { target: { value: '-12.5' } });
    expect(onChange).toHaveBeenLastCalledWith(-12.5);
    expect(getInput().value).toBe('-12.5');
  });

  it('should keep a partly typed number and report undefined.', () => {
    const onChange = vi.fn();
    render(<TestComponent onChange={onChange} />);
    fireEvent.change(getInput(), { target: { value: '-' } });
    expect(onChange).toHaveBeenLastCalledWith(undefined);
    expect(getInput().value).toBe('-');
  });

  it('should keep a trailing separator while the value is unchanged.', () => {
    const onChange = vi.fn();
    const { rerender } = render(<TestComponent value={1} onChange={onChange} />);
    fireEvent.change(getInput(), { target: { value: '1.' } });
    expect(onChange).toHaveBeenLastCalledWith(1);
    rerender(<TestComponent value={1} onChange={onChange} />);
    expect(getInput().value).toBe('1.');
  });

  it('should not accept other text.', () => {
    const onChange = vi.fn();
    render(<TestComponent defaultValue={3} onChange={onChange} />);
    fireEvent.change(getInput(), { target: { value: '3a' } });
    expect(onChange).not.toHaveBeenCalled();
    expect(getInput().value).toBe('3');
  });

  it('should report undefined when cleared.', () => {
    const onChange = vi.fn();
    render(<TestComponent defaultValue={3} onChange={onChange} />);
    fireEvent.change(getInput(), { target: { value: '' } });
    expect(onChange).toHaveBeenLastCalledWith(undefined);
    expect(getInput().value).toBe('');
  });

  it('should show a value changed from outside.', () => {
    const { rerender } = render(<TestComponent value={1} />);
    fireEvent.change(getInput(), { target: { value: '1.' } });
    rerender(<TestComponent value={7} />);
    expect(getInput().value).toBe('7');
  });
});
