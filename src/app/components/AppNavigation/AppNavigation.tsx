import {
  CSSProperties,
  ReactElement,
  ReactNode,
  useCallback,
  useEffect,
  useState,
} from 'react';
import { createPortal } from 'react-dom';

import { AppLogo } from './components/AppLogo/AppLogo';
import { DesktopNavigation } from './components/DesktopNavigation';
import { MobileNavigation } from './components/MobileNavigation';
import { lx } from '../../../core/utils/lx';
import { NavigationProvider } from './AppNavigation.context';
import { LogoRoute, Route } from './AppNavigation.types';

import styles from './AppNavigation.module.scss';

export interface AppNavigationProps {
  name?: string;
  className?: string;
  glass?: boolean;
  logoPath?: string;
  logoRoute?: LogoRoute;
  logoSize?: number | string;
  location: string;
  logo?: ReactNode;
  maxWidth?: number | string;
  mobile?: boolean;
  onNavigate: (path: string) => void;
  portalTarget?: Element;
  routes: Route[];
  secondaryControls?: ReactElement | ReactElement[];
  secondaryRoutes?: Route[];
}

export const AppNavigation = ({
  name,
  className,
  glass = false,
  logoPath,
  logoRoute,
  logoSize,
  location,
  logo,
  maxWidth = '100vw',
  mobile = false,
  onNavigate,
  portalTarget = document.body,
  routes,
  secondaryControls,
  secondaryRoutes,
}: AppNavigationProps): ReactElement => {
  const [state, setState] = useState<string[] | null>(null);
  const navigate = useCallback((path: string) => {
    onNavigate(path);
    setState(null); // Close all navigation accordions, menus, etc.
  }, [onNavigate]);

  // The path can also change without the navigation, such as with the browser's back button
  const [path] = location.split('?');
  useEffect(() => {
    setState(null);
  }, [path]);

  return createPortal((
    <div
      className={lx(glass ? {} : {
        variant: 'surface',
        border: 'bottom',
      }, styles.appNavigation, className)}
      style={logoSize !== undefined ? {
        '--logo-size': typeof logoSize === 'number' ? `${logoSize}px` : logoSize,
      } as CSSProperties : undefined}
    >
      {/* Glass is applied to this child, not the root. See AppNavigation.module.scss. */}
      {glass && (
        <div className={lx({
          variant: 'glass',
          border: 'bottom',
        }, styles.appNavigationGlass)} />
      )}
      <div className={styles.appNavigationContent} style={{ maxWidth }} data-layout={mobile ? 'mobile' : 'desktop'}>
        <NavigationProvider value={{ navigate, location, state, setState }}>
          <AppLogo className={styles.appNavigationLogo} name={name} path={logoPath} route={logoRoute}>
            {logo}
          </AppLogo>
          <div className={styles.appNavigationNavigation}>
            {mobile ? (
              <MobileNavigation name={name} logo={logo} logoPath={logoPath} logoRoute={logoRoute} routes={routes} secondaryRoutes={secondaryRoutes} />
            ) : (
              <DesktopNavigation routes={routes} secondaryRoutes={secondaryRoutes} />
            )}
          </div>
          {secondaryControls && (
            <div className={styles.appNavigationSecondaryControls}>
              {secondaryControls}
            </div>
          )}
        </NavigationProvider>
      </div>
    </div>
  ), portalTarget);
};
