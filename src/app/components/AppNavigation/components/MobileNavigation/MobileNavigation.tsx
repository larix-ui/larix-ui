import { ReactElement,ReactNode } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import clsx from 'clsx';
import { Menu, X } from 'lucide-react';

import { Button } from '../../../../../core/components/Button';
import { ScrollArea } from '../../../../../core/components/ScrollArea';
import { lx } from '../../../../../core/utils';
import { useNavigationContext } from '../../AppNavigation.context';
import { LogoRoute, Route } from '../../AppNavigation.types';
import { locationToAncestorPaths } from '../../AppNavigation.utils';
import { AppLogo } from '../AppLogo';
import { MobileRoutes } from '../MobileRoutes';

import styles from './MobileNavigation.module.scss';

interface MobileNavigationProps {
  name?: string;
  logo?: ReactNode;
  logoPath?: string;
  logoRoute?: LogoRoute;
  routes: Route[];
  secondaryRoutes?: Route[];
}

export const MobileNavigation = ({
  name,
  logo,
  logoPath,
  logoRoute,
  routes,
  secondaryRoutes = [],
}: MobileNavigationProps): ReactElement => {
  const { location, state, setState } = useNavigationContext();
  const handleOpenChange = (open: boolean): void => {
    setState(open ? locationToAncestorPaths(location).slice(0, -1) : null);
  };
  return (
    <Dialog.Root open={!!state} onOpenChange={handleOpenChange}>
      <Dialog.Trigger render={(props) => (
        <Button
          {...props}
          aria-label="Open navigation menu"
          corners="round"
          icon={<Menu />}
          size="large"
          variant="ghost"
        />
      )} />
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.mobileNavigationBackdrop} />
        <Dialog.Popup className={clsx(lx({ elevation: 5, variant: 'surface' }), styles.mobileNavigationDrawer)}>
          <div className={clsx(lx({
            variant: 'surface',
            border: 'bottom',
          }), styles.mobileNavigationHeader)}>
            <AppLogo name={name} path={logoPath} route={logoRoute}>
              {logo}
            </AppLogo>
            <Dialog.Close render={(props) => (
              <Button
                {...props}
                aria-label="Close navigation menu"
                corners="round"
                icon={<X />}
                size="large"
                variant="ghost"
              />
            )} />
          </div>
          <ScrollArea className={styles.mobileNavigationScrollArea}>
            <nav className={styles.mobileNavigationRoutesList}>
              <MobileRoutes routes={routes} />
              <MobileRoutes routes={secondaryRoutes} />
            </nav>
          </ScrollArea>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
