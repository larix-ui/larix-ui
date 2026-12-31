import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { AppNavigation, AppNavigationProps } from './AppNavigation';

const props: AppNavigationProps = {
  location: '/overview',
  onNavigate: vi.fn(),
  routes: [
    { title: 'Overview', path: '/overview' },
    { title: 'Handbook', path: '/handbook', children: [{ title: 'Styling', path: '/handbook/styling' }] },
  ],
};

describe('AppNavigation', () => {
  afterEach(cleanup);

  it('should close the mobile drawer when the path changes.', async () => {
    const { rerender } = render(<AppNavigation {...props} mobile />);
    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));
    await screen.findByRole('dialog');
    rerender(<AppNavigation {...props} mobile location="/handbook" />);
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });
  it('should keep the mobile drawer open when only the query string changes.', async () => {
    const { rerender } = render(<AppNavigation {...props} mobile />);
    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));
    await screen.findByRole('dialog');
    rerender(<AppNavigation {...props} mobile location="/overview?tab=info" />);
    expect(screen.getByRole('dialog').hasAttribute('data-open')).toBe(true);
  });
  it('should close the mobile drawer when the current page is picked.', async () => {
    render(<AppNavigation {...props} mobile />);
    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));
    await screen.findByRole('dialog');
    fireEvent.click(screen.getByText('Overview'));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });
  it('should close an open desktop menu when the path changes.', async () => {
    const { rerender } = render(<AppNavigation {...props} />);
    fireEvent.keyDown(screen.getByText('Handbook'), { key: 'ArrowDown' }); // A click opens the page
    await screen.findByText('Styling');
    rerender(<AppNavigation {...props} location="/handbook/styling" />);
    await waitFor(() => expect(screen.queryByText('Styling')).toBeNull());
  });
});
