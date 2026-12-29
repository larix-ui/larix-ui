import {
  ReactElement,
  ReactNode,
  useCallback,
  useRef,
  useState,
} from 'react';
import {
  Map as MapGL,
  MapRef,
  Marker,
  ViewStateChangeEvent,
} from 'react-map-gl/maplibre';
import clsx from 'clsx';
import { MapPin as MapPinIcon } from 'lucide-react';

import { Button } from '../../../core/components/Button';
import { useClusteredPins } from './Map.hooks';
import { MapPin, MapViewport } from './Map.types';

import 'maplibre-gl/dist/maplibre-gl.css';
import shadows from '../../../core/style/shadows.module.scss';
import styles from './Map.module.scss';

export interface MapProps<T = unknown> {
  className?: string;
  clusterMaxZoom?: number;
  clusterRadius?: number;
  initialViewport: MapViewport;
  mapStyle: string;
  onPinClick?: (pin: MapPin<T>) => void;
  pins: MapPin<T>[];
  renderPin?: (pin: MapPin<T>) => ReactNode;
}

export const Map = <T,>({
  className,
  clusterMaxZoom,
  clusterRadius,
  initialViewport,
  mapStyle,
  onPinClick,
  pins,
  renderPin,
}: MapProps<T>): ReactElement => {
  const mapRef = useRef<MapRef>(null);
  const [zoom, setZoom] = useState(initialViewport.zoom);

  const points = useClusteredPins(pins, zoom, {
    maxZoom: clusterMaxZoom,
    radius: clusterRadius,
  });

  const handleMove = useCallback((event: ViewStateChangeEvent): void => {
    setZoom(event.viewState.zoom);
  }, []);

  return (
    <div className={clsx(styles.map, className)}>
      <MapGL
        ref={mapRef}
        initialViewState={initialViewport}
        mapStyle={mapStyle}
        onMove={handleMove}
        style={{ width: '100%', height: '100%' }}
      >
        {points.map((point) => (
          point.type === 'cluster' ? (
            <Marker
              key={point.key}
              latitude={point.lat}
              longitude={point.lng}
              onClick={() => mapRef.current?.flyTo({
                center: [point.lng, point.lat],
                duration: 400,
                zoom: point.expansionZoom,
              })}
            >
              <Button
                className={clsx(shadows.elevation2, styles.marker)}
                corners="round"
                intent="primary"
                size="small"
                text={String(point.count)}
                variant="solid"
              />
            </Marker>
          ) : (
            <Marker
              key={point.key}
              latitude={point.lat}
              longitude={point.lng}
              onClick={() => onPinClick?.(point.pin)}
            >
              {renderPin ? renderPin(point.pin) : (
                <Button
                  className={clsx(shadows.elevation2, styles.marker)}
                  corners="round"
                  icon={<MapPinIcon />}
                  size="small"
                  variant="solid"
                />
              )}
            </Marker>
          )
        ))}
      </MapGL>
    </div>
  );
};

Map.displayName = 'Map';
