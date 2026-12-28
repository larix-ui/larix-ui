import {
  cleanup,
  render,
  screen,
} from '@testing-library/react';
import {
  afterEach,
  describe,
  expect,
  it,
} from 'vitest';

import { LoadingProvider } from '../LoadingProvider';
import { Text } from '../Text';
import { Card } from './Card';

import borders from '../../style/borders.module.scss';
import styles from './Card.module.scss';

const getHeader = (container: HTMLElement) => container.getElementsByClassName(styles.cardHeader)[0];
const getContent = (container: HTMLElement) => container.getElementsByClassName(styles.cardContent)[0];
const getFooter = (container: HTMLElement) => container.getElementsByClassName(styles.cardFooter)[0];

describe('Card', () => {
  afterEach(() => {
    cleanup();
  });

  it('shows a string title while its content is loading.', () => {
    render(
      <LoadingProvider loading>
        <Card title="Recent Results">
          <Text>Content</Text>
        </Card>
      </LoadingProvider>,
    );
    expect(screen.getByRole('heading', { name: 'Recent Results' })).toBeTruthy();
    expect(screen.queryByText('Content')).toBeNull();
  });

  it('shows a skeleton for a text element title while loading.', () => {
    render(
      <LoadingProvider loading>
        <Card title={<Text as="h2">Player Name</Text>} />
      </LoadingProvider>,
    );
    expect(screen.queryByText('Player Name')).toBeNull();
  });

  it('hides the header without a title or header actions.', () => {
    const { container } = render(<Card footerActions={<button>Save</button>}>Content</Card>);
    expect(getHeader(container)).toBeUndefined();
    expect(getFooter(container)).toBeTruthy();
  });

  it('hides the footer without footer actions.', () => {
    const { container } = render(<Card title="Recent Results">Content</Card>);
    expect(getHeader(container)).toBeTruthy();
    expect(getFooter(container)).toBeUndefined();
  });

  it('shows header actions without a title.', () => {
    const { container } = render(<Card headerActions={<button>View All</button>}>Content</Card>);
    expect(getHeader(container).contains(screen.getByRole('button', { name: 'View All' }))).toBe(true);
    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('only borders the header and footer when it has a border.', () => {
    const { container, rerender } = render(<Card footerActions="Footer" title="Recent Results" />);
    expect(getHeader(container).classList.contains(borders.borderBottom)).toBe(true);
    expect(getFooter(container).classList.contains(borders.borderTop)).toBe(true);

    rerender(<Card border={false} footerActions="Footer" title="Recent Results" />);
    expect(getHeader(container).classList.contains(borders.borderBottom)).toBe(false);
    expect(getFooter(container).classList.contains(borders.borderTop)).toBe(false);
  });

  it('only changes the content padding when padding is disabled.', () => {
    const { container, rerender } = render(<Card footerActions="Footer" title="Recent Results">Content</Card>);
    const paddedHtml = container.innerHTML;
    expect(getContent(container).getAttribute('data-padding')).toBe('true');

    rerender(<Card disablePadding footerActions="Footer" title="Recent Results">Content</Card>);
    expect(getContent(container).getAttribute('data-padding')).toBe('false');
    expect(container.innerHTML).toBe(paddedHtml.replace('data-padding="true"', 'data-padding="false"'));
  });

  it('adds each class name to its own part only.', () => {
    const { container } = render(
      <Card
        className="card"
        classNameContent="content"
        classNameFooter="footer"
        classNameHeader="header"
        footerActions="Footer"
        title="Recent Results"
      >
        Content
      </Card>,
    );
    expect([...container.getElementsByClassName('card')]).toEqual([container.firstElementChild]);
    expect([...container.getElementsByClassName('content')]).toEqual([getContent(container)]);
    expect([...container.getElementsByClassName('footer')]).toEqual([getFooter(container)]);
    expect([...container.getElementsByClassName('header')]).toEqual([getHeader(container)]);
  });
});
