# Larix UI

A React component library for the Combat Command application.

## [Storybook](https://larix-ui.github.io/larix-ui/)

## Installation

```bash
npm install @ianpaschal/larix-ui
```

## Peer Dependencies

This library requires the following peer dependencies:

- `react` >= 18.0.0
- `react-dom` >= 18.0.0
- `react-router-dom` ^7.9.4

## Usage

### Importing Components

```typescript
import { AppLogo, AppNavigation, Badge } from '@ianpaschal/larix-ui';
import '@ianpaschal/larix-ui/index.css';
```

### Importing Styles

The library provides several style exports:

```typescript
// Main stylesheet (includes all component styles)
import '@ianpaschal/larix-ui/index.css';

// CSS variables only
import '@ianpaschal/larix-ui/styles/variables.css';

// CSS reset only
import '@ianpaschal/larix-ui/styles/reset.css';
```

## Components

[WIP: See Storybook]

## ThemeProvider

`ThemeProvider` manages the active theme and exposes it (along with controls) to the component tree via context.

### Setup

Wrap your app once at the root. No props are required — the provider always starts on the `__system` theme, which follows the OS light/dark preference.

```tsx
import { ThemeProvider } from '@ianpaschal/larix-ui';

const App = () => (
  <ThemeProvider>
    <YourApp />
  </ThemeProvider>
);
```

### Registering a theme

Call `registerTheme` at module level before your app mounts. It takes a key, a partial theme object, and an optional parent key to inherit from (defaults to `'light'`).

```ts
import { registerTheme } from '@ianpaschal/larix-ui';

// Extend the built-in light theme
registerTheme('brand', {
  displayName: 'Brand',
  intents: {
    primary: {
      bg: '#FF5500',
      text: '#FFFFFF',
      focus: '#FF5500',
    },
  },
});

// Extend a different built-in theme
registerTheme('brand-dark', {
  displayName: 'Brand Dark',
  intents: {
    primary: {
      bg: '#FF5500',
      text: '#FFFFFF',
      focus: '#FF5500',
    },
  },
}, 'dark');
```

Built-in keys are `'light'`, `'dark'`, and `'midnight'`. The special key `'__system'` (also exported as `SYSTEM_THEME_KEY`) is the default and resolves to `'light'` or `'dark'` based on `prefers-color-scheme`.

### Switching themes

Use `useThemeManager` inside the tree to read the current state and switch themes:

```tsx
import { useThemeManager } from '@ianpaschal/larix-ui';

const ThemeSelector = () => {
  const { key, options, setTheme } = useThemeManager();
  return (
    <Select
      value={key}
      options={options}
      onChange={(value) => setTheme(value)}
    />
  );
};
```

`options` is a memoized `SelectOption[]` derived from the registry (including a "System" entry for `__system`), so it always reflects any themes registered at startup.

### Reading the current theme

`useThemeManager` also exposes `theme`, the resolved `Theme` object, for cases where you need direct access to token values:

```ts
const { theme } = useThemeManager();
console.log(theme.surface.card.bg);
```

## Sizes, Radii and Type

Themes only set colors and surface effects. Sizes, corner radii and type sizes belong to the app, not to a theme, so switching themes never changes the layout. They are CSS custom properties on `:root`, and each one can be changed on its own.

To change them, set them on `:root` in any stylesheet. The defaults are in the library's lowest layer, so your values win wherever they load, as long as they aren't in a layer of their own:

```scss
:root {
  // Denser controls
  --size-small: 1.75rem;

  // Rounder corners
  --border-radius-normal: 0.5rem;
  --border-radius-wide: 0.75rem;

  // Smaller text
  --font-size-normal: 0.875rem;
  --line-height-normal: 1.25rem;
}
```

| Variables | Default | Used for |
| --- | --- | --- |
| `--size-small`, `--size-normal`, `--size-large` | `2rem`, `2.5rem`, `3rem` | Height of controls at each `size`. Padding follows from the height and the font size. A checkbox is half of its size. |
| `--switch-size-small`, `--switch-size-normal`, `--switch-size-large` | `0.75rem`, `1rem`, `1.5rem` | Height of a `Switch` at each `size`. |
| `--border-radius-tight`, `--border-radius-normal`, `--border-radius-wide` | `0.25rem`, `0.375rem`, `0.5rem` | Corners, chosen with `corners`. |
| `--font-size-small`, `--font-size-normal`, `--font-size-large` | `0.875rem`, `1rem`, `1.125rem` | Text. Variants use the normal size. |
| `--line-height-small`, `--line-height-normal`, `--line-height-large` | `1.25rem`, `1.5rem`, `1.75rem` | Line heights matching each text size. |
| `--border-width`, `--focus-width` | `1px`, `3px` | Borders and focus rings. |
| `--page-padding`, `--modal-padding` | `0.5rem`, `1rem` | Space around pages and inside modals. |

From 480px wide, the library makes text one step smaller and gives pages and modals more padding. This will change in the next major release: those wider values become the defaults, and apps that want larger text on small screens add their own media query.

Hit areas stay at least 40px whatever the sizes, so smaller controls remain easy to click and tap.

## Development

### Building

```bash
npm run build
```

### Storybook

View components in Storybook:

```bash
npm run storybook
```

Build Storybook for production:

```bash
npm run build-storybook
```

### Linting

```bash
# TypeScript and ESLint
npm run lint

# SCSS
npm run lint:scss
```

### Generating Type Definitions for SCSS Modules

```bash
npm run gen:scss
```

## License

The code in this repository is licensed under the MIT License.
See `LICENSE` for details.

> **NOTE:** "Combat Command" and the Combat Command logo are trademarks of Ian Paschal and are not licensed under the MIT License. Use of these trademarks requires prior written permission.
> The `<AppLogo/>` component exists as a means to render the Combat Command logo according to brand guidelines _when/where permitted_.
