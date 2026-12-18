# Map

The `Map` component, built on MapLibre.

```typescript
import { Map } from '@ianpaschal/larix-ui/map';
```

## Setting the Worker URL

MapLibre loads map tiles in a web worker, which lives in its own file: `maplibre-gl/dist/maplibre-gl-worker.mjs`.
MapLibre looks for that file next to its own code.
Once a bundler has bundled MapLibre into your app, that file is no longer there.
The map then loads its style but never renders any tiles, and no error is shown.

Tell MapLibre where the worker file is by calling `setWorkerUrl` once, at your app's entry point.
How you get the file's URL depends on your bundler.

### Vite

Vite's `?worker&url` suffix bundles the worker file into your build and returns its URL.
See [Import With Query Suffixes](https://vite.dev/guide/features#import-with-query-suffixes).
Use `?worker&url`, not `?url`.
The worker file imports `maplibre-gl-shared.mjs`, which `?url` leaves out of the build.

```typescript
import { setWorkerUrl } from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

setWorkerUrl(maplibreWorkerUrl);
```

### Webpack

Webpack 5 copies files referenced with `new URL(..., import.meta.url)` into your build.
See [URL Assets](https://webpack.js.org/guides/asset-modules/#url-assets).

```typescript
import { setWorkerUrl } from 'maplibre-gl';

setWorkerUrl(new URL('maplibre-gl/dist/maplibre-gl-worker.mjs', import.meta.url).href);
```
