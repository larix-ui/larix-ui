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

## Usage

### Importing Components

```typescript
import { Badge, Button } from '@ianpaschal/larix-ui';
import '@ianpaschal/larix-ui/index.css';
import '@ianpaschal/larix-ui/fonts';
```

Import `index.css` and `fonts` once, at your app's entry point.
See [Fonts](#fonts) for when to leave out the `fonts` import.

### Importing Add-On Modules

Some components are not part of the main entry point.
Components with heavy dependencies and app shells each have their own subpath:

| Subpath | Components |
| --- | --- |
| `@ianpaschal/larix-ui/app` | `AppNavigation` |
| `@ianpaschal/larix-ui/charts` | `ChartBar`, `ChartLegend`, `ChartLine`, `ChartPie` and `ChartRatio` |
| `@ianpaschal/larix-ui/map` | `Map` |
| `@ianpaschal/larix-ui/markdown` | `MarkdownEditor` and `MarkdownRenderer` |
| `@ianpaschal/larix-ui/pdf` | `PdfViewer` and `PdfThumbnail` |

```typescript
import { PdfViewer } from '@ianpaschal/larix-ui/pdf';
```

Their styles are included in `index.css`.
Stylesheets from their dependencies, such as MapLibre's and `react-pdf`'s, are imported by the components themselves.
Your bundler loads them only when you use the component.

#### App Shells

An app shell is the frame around an app's pages, such as its navigation.
Each shell is a complete frame, and all of them are built on the same `location` / `onNavigate` model.
They need no router: they show the current `location` and call `onNavigate` when the user picks a route.

### Importing Styles

`@ianpaschal/larix-ui/index.css` is the only stylesheet.
It contains the design tokens, the reset and the styles of every component, including the add-on modules.
The reset clears the browser's default margins on headings and text blocks, and makes form controls inherit their font.
It is in the library's lowest layer, so any other style overrides it.

### Fonts

Larix UI is designed around [Figtree](https://fonts.google.com/specimen/Figtree).
The font is not part of `index.css`, so apps that use their own font never download it.

To use Figtree, import `fonts` once at your app's entry point:

```typescript
import '@ianpaschal/larix-ui/fonts';
```

It loads weights 300 to 800 from `@fontsource/figtree`, which is installed with Larix UI.
Your bundler serves the font files as separate assets.

To use your own font, leave out that import and set `--lx-font-family`:

```css
:root {
  --lx-font-family: "Inter", system-ui, sans-serif;
}
```

Spacing and type sizes are tuned for Figtree, so text in other fonts may look slightly larger or smaller.

## Upgrading From 0.2

This release changes several imports, class names and CSS variables.

### Components Moved to Subpaths

These components are no longer exported from `@ianpaschal/larix-ui`.
Import them from their subpath instead:

| Components | New Import |
| --- | --- |
| `AppNavigation` | `@ianpaschal/larix-ui/app` |
| `ChartBar`, `ChartLegend`, `ChartLine`, `ChartPie` and `ChartRatio` | `@ianpaschal/larix-ui/charts` |
| `Map` | `@ianpaschal/larix-ui/map` |
| `MarkdownEditor` and `MarkdownRenderer` | `@ianpaschal/larix-ui/markdown` |
| `PdfViewer` and `PdfThumbnail` | `@ianpaschal/larix-ui/pdf` |

```typescript
// Before
import { Button, ChartBar, PdfViewer } from '@ianpaschal/larix-ui';

// After
import { Button } from '@ianpaschal/larix-ui';
import { ChartBar } from '@ianpaschal/larix-ui/charts';
import { PdfViewer } from '@ianpaschal/larix-ui/pdf';
```

### Figtree Is No Longer Bundled

`index.css` no longer includes the Figtree font.
Add `import '@ianpaschal/larix-ui/fonts';` next to your `index.css` import to keep it.
See [Fonts](#fonts).

### Map No Longer Sets the Worker URL

`Map` no longer calls MapLibre's `setWorkerUrl`.
Call it once at your app's entry point, or the map renders no tiles and shows no error.
See [Setting the Worker URL](src/map/README.md#setting-the-worker-url) for how to do this with your bundler.

### Style Class Helpers

- `getStyleClassNames` - Removed. Use `lx`, which takes the same config and returns a class string, followed by any extra classes as with `clsx`.
- `sx` - Renamed to `lx`. `sx` still works but is deprecated and will be removed in a later release.

### Class Names Are Prefixed

Class names generated for components now start with `lx-`, for example `.button` becomes `.lx-button`.
Update any selectors in your own CSS that target Larix UI classes.

### CSS Variables Are Prefixed

Every CSS variable the library defines on `:root` now starts with `--lx-`, for example `--border-width` becomes `--lx-border-width` and `--color-card-bg` becomes `--lx-color-card-bg`.
Rename any of these variables that your app sets or reads.
This covers theme colors, sizes, corners, type, spacing and `--font-family`.
See [Sizes, Radii and Type](#sizes-radii-and-type) for the full list of layout variables.

Variables scoped to a single component, such as `--size`, keep their names.

### Headings Are No Longer Styled Globally

The base styles no longer set the size, weight or color of bare `h1`, `h2` and `h3` elements.
Use `Text` with `as="h1"` to `as="h4"` instead, or style your own headings with the `--lx-font-size-h1` to `--lx-font-size-h4` and `--lx-line-height-h1` to `--lx-line-height-h4` variables.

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

## Loading States

`LoadingProvider` switches a sub-tree into a loading state from a single flag.
Inside it, `Text` renders pulsing skeleton lines instead of its children, and `useLoading` returns the effective state for your own components.

### Nested Tiers

Providers can be nested.
A nested provider that is loading covers its own sub-tree; one that is not loading inherits the parent's state, so a page-level load still covers everything.

```tsx
import { LoadingProvider, Text } from '@ianpaschal/larix-ui';

const Page = ({ pageLoading, statsLoading }: PageProps) => (
  <LoadingProvider loading={pageLoading}>
    <Text as="h1">{title}</Text>
    <LoadingProvider loading={statsLoading}>
      <Text lines={2.5}>{summary}</Text>
    </LoadingProvider>
  </LoadingProvider>
);
```

### Skeleton Lines

The `lines` prop sets how many skeleton lines `Text` shows while loading, and defaults to `1`.
Each whole line is full width, and the fractional remainder sets the width of the final line.
For example, `0.5` is one line at 50% width and `2.5` is two full lines plus a third at 50% width.
Each line takes up the text's line height, and its thickness is the theme's `skeleton.textProportion` of the font size, so both follow the text's `as` and any styles of your own.
Skeleton lines are hidden from assistive technology, which reads `loadingLabel` instead.
It defaults to "Loading"; pass your own to say what is loading, for example `<Text as="h1" loadingLabel="Tournament title">`.

### Text Styles

`as` sets both the style and the element `Text` renders, and defaults to `p`.
`p` and `h1` to `h4` render that element, with the same sizes markdown content uses.
`ui-small`, `ui` and `ui-large` render a `span` with the control text sizes.

### Custom Placeholders

Use `Skeleton` for avatars, images, buttons and other areas.
`width` and `height` take any CSS length, and `corners` takes the same values as `lx` plus `round` for circles and pills.

```tsx
import { Skeleton, useLoading } from '@ianpaschal/larix-ui';

const Avatar = ({ src }: AvatarProps) => {
  const loading = useLoading();
  if (loading) {
    return <Skeleton width={40} height={40} corners="round" />;
  }
  return <img src={src} width={40} height={40} />;
};
```

The theme's `skeleton.animation` sets the animation: `pulse` fades skeletons in and out, and `wave` sweeps a highlight across them.
Every skeleton animates in sync, however late it mounts and whichever provider started the load.
The animation is disabled when the user prefers reduced motion.

## Toasts

Wrap your app once in `ToastProvider`, then call `toast` from anywhere, including code outside React components.

```tsx
import { toast, ToastProvider } from '@ianpaschal/larix-ui';

const App = () => (
  <ToastProvider>
    <Routes />
  </ToastProvider>
);

toast.success('Saved changes!');
toast.error('Error', { description: 'Please check the form for errors.' });
```

`toast.success`, `toast.info`, `toast.warning` and `toast.error` each take a title and optional `description`, `icon`, `timeout` and `action`.
An `action` adds a button, such as "Undo", which calls its `onClick` and closes the toast.
Each sets the toast's intent (`success`, `info`, `warning` or `danger`), which picks its icon and default timeout; a `timeout` of `0` keeps the toast open until it is closed.
They return the toast's ID, which `toast.close` takes; call `toast.close()` without an ID to close every toast.

`toast.custom` renders your own content inside the toast, which still stacks, swipes and times out like any other.
Its render function receives the toast's `id` and a `close` function.

```tsx
toast.custom(({ close }) => (
  <PairingsReady onView={close} />
), { timeout: 0 });
```

`offset` moves the toasts further from the `top`, `bottom`, `left` or `right` edge, so that they do not cover an app bar: `offset={{ top: 'var(--lx-app-bar-height)' }}`.
`dismissible` adds a close button to every toast, and `glass` makes their background translucent and blurred.

Toasts stack with the newest in front and older ones peeking out behind it; hovering the stack expands it.
`position` sets where the stack sits: `top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center` or `bottom-right`, the default.
`limit` sets how many are shown at once, and defaults to `3`; the oldest toast makes room for a new one.
Only the toasts themselves take pointer events, so the area around them stays clickable.
Toasts can be swiped toward the edge and side they sit on to dismiss them.

## Sizes, Radii and Type

Themes only set colors and surface effects. Sizes, corner radii and type sizes belong to the app, not to a theme, so switching themes never changes the layout. They are CSS custom properties on `:root`, and each one can be changed on its own.

To change them, set them on `:root` in any stylesheet. The defaults are in the library's `base` layer, so your values win wherever they load, as long as they aren't in a layer of their own:

```scss
:root {
  // Denser controls
  --lx-size-small: 1.75rem;

  // Rounder corners
  --lx-border-radius-normal: 0.5rem;
  --lx-border-radius-wide: 0.75rem;

  // Smaller text
  --lx-font-size-normal: 0.875rem;
  --lx-line-height-normal: 1.25rem;
}
```

| Variables | Default | Used for |
| --- | --- | --- |
| `--lx-size-small`, `--lx-size-normal`, `--lx-size-large` | `2rem`, `2.5rem`, `3rem` | Height of controls at each `size`. Padding follows from the height and the font size. A checkbox is half of its size. |
| `--lx-switch-size-small`, `--lx-switch-size-normal`, `--lx-switch-size-large` | `0.75rem`, `1rem`, `1.5rem` | Height of a `Switch` at each `size`. |
| `--lx-border-radius-tight`, `--lx-border-radius-normal`, `--lx-border-radius-wide` | `0.25rem`, `0.375rem`, `0.5rem` | Corners, chosen with `corners`. |
| `--lx-font-size-small`, `--lx-font-size-normal`, `--lx-font-size-large` | `0.875rem`, `1rem`, `1.125rem` | Text. Variants use the normal size. |
| `--lx-line-height-small`, `--lx-line-height-normal`, `--lx-line-height-large` | `1.25rem`, `1.5rem`, `1.75rem` | Line heights matching each text size. |
| `--lx-font-size-p`, `--lx-line-height-p` | `1rem`, `1.625rem` | Paragraphs in `Text` and markdown content. |
| `--lx-font-size-h1` to `--lx-font-size-h4` | `1.5rem`, `1.25rem`, `1rem`, `0.875rem` | Headings, by level. Used by `Text` and markdown content. |
| `--lx-line-height-h1` to `--lx-line-height-h4` | `1.75rem`, `1.5rem`, `1.5rem`, `1.25rem` | Line heights matching each heading level. |
| `--lx-border-width`, `--lx-focus-width` | `1px`, `3px` | Borders and focus rings. |
| `--lx-page-padding`, `--lx-modal-padding` | `0.5rem`, `1rem` | Space around pages and inside modals. |
| `--lx-duration-fast`, `--lx-duration-normal`, `--lx-duration-slow` | `150ms`, `200ms`, `450ms` | Transition lengths. Fast for small controls and popups, normal for variants and indicators, slow for drawers and navigation. |
| `--lx-easing` | `cubic-bezier(0.32, 0.72, 0, 1)` | Transition curve, shared by every speed. |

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
