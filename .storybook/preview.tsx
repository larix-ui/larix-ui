import type { Preview } from '@storybook/react';
import { setWorkerUrl } from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

import { SYSTEM_THEME_KEY, ThemeProvider } from '../src/core/components/ThemeProvider';

import { DocsContainer } from './DocsContainer';
import '../src/core/style/index.scss';
import '../src/fonts';
import './preview.css';

setWorkerUrl(maplibreWorkerUrl);

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      defaultValue: SYSTEM_THEME_KEY,
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: SYSTEM_THEME_KEY, title: 'System' },
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
          { value: 'daybreak', title: 'Daybreak' },
          { value: 'midnight', title: 'Midnight' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const bodyBackground = context.parameters.bodyBackground as string | undefined;
      return (
        <ThemeProvider theme={(context.globals.theme as string) ?? SYSTEM_THEME_KEY}>
          {bodyBackground && <style>{`body { background-color: ${bodyBackground}; }`}</style>}
          <Story />
        </ThemeProvider>
      );
    },
  ],
  parameters: {
    docs: {
      container: DocsContainer,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        method: 'alphabetical',
        order: ['Core', '*'],
      },
    },
  },
};

export default preview;
