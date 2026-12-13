import {
  CSSProperties,
  ReactElement,
  ReactNode,
  useLayoutEffect,
} from 'react';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import clsx from 'clsx';
import { X } from 'lucide-react';

import { ModalProps } from '../../types';
import { getCssValue } from '../../utils/getCssValue';
import { getStyleClassNames } from '../../utils/getStyleClassNames';
import { Button, ButtonProps } from '../Button';
import { ScrollArea } from '../ScrollArea';
import { DialogContext, DialogContextProvider } from './Dialog.context';
import { useDialogManager } from './DialogManager.hooks';

import styles from './Dialog.module.scss';

export type DialogAction = Omit<ButtonProps, 'onClick'> & {
  onClick?: (id?: string) => void;
};

export interface DialogProps extends ModalProps {
  actions?: DialogAction[];
  cancelText?: string;
  confirmText?: string;
  content?: ReactNode;
  dirty: boolean;
  disabled: boolean;
  id: string;
  onCancel?: (dirty: boolean) => void;
  open: boolean;
  preventCancel?: boolean;
  renderContent?: (props: DialogContext) => ReactNode;
  title: string;
};

export interface DialogPropsWithNested extends DialogProps {
  nested?: DialogProps[];
}

export const Dialog = ({
  actions,
  cancelText,
  confirmText,
  content,
  dirty,
  disabled,
  disablePadding = false,
  disableScroll = false,
  fullHeight = false,
  fullWidth = false,
  glass = false,
  id,
  maxHeight,
  maxWidth,
  nested,
  onCancel,
  open: isOpen,
  preventCancel = false,
  renderContent,
  title,
}: DialogPropsWithNested): ReactElement => {
  const { remove, setDirty, setOpen } = useDialogManager();

  const handleOpenChange = (open: boolean): void => {
    if (!open && !disabled) {
      if (onCancel) {
        onCancel(dirty);
      } else {
        setOpen(id, false);
      }
    }
  };

  useLayoutEffect(() => {
    setOpen(id, true);
  }, [id, setOpen]);

  const handleOpenChangeComplete = (open: boolean): void => {
    if (!open) {
      remove(id);
    }
  };

  const contextValue = {
    id,
    open: isOpen,
    setOpen: (open: boolean) => setOpen(id, open),
    dirty,
    setDirty: (dirty: boolean) => setDirty(id, dirty),
  };

  const showFooter = !actions || actions.length > 0;

  const [child, ...children] = nested ?? [];
  return (
    <BaseDialog.Root
      open={isOpen}
      onOpenChange={handleOpenChange}
      onOpenChangeComplete={handleOpenChangeComplete}
      disablePointerDismissal={true}
    >
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className={styles.dialogBackdrop} onClick={() => !preventCancel && handleOpenChange(false)} />
        <BaseDialog.Popup
          className={clsx(getStyleClassNames({
            corners: 'wide',
            variant: 'surface',
            border: true,
            glass,
          }), styles.dialogPopup)}
          style={{
            '--dialog-user-max-width': getCssValue(maxWidth),
            '--dialog-user-max-height': getCssValue(maxHeight),
          } as CSSProperties}
          data-full-width={fullWidth || undefined}
          data-full-height={fullHeight || undefined}
        >
          <div className={styles.dialogHeader}>
            <BaseDialog.Title>
              {title}
            </BaseDialog.Title>
            {!preventCancel && (
              <BaseDialog.Close render={(props) => (
                <Button {...props} className={styles.dialogHeaderClose} icon={<X />} variant="ghost" intent="secondary" disabled={disabled} />
              )} />
            )}
          </div>
          <DialogContextProvider value={contextValue}>
            {disableScroll ? (
              <div className={styles.dialogContent} data-padding={!disablePadding} data-disable-scroll>
                {renderContent ? renderContent(contextValue) : content}
              </div>
            ) : (
              <ScrollArea className={styles.dialogScrollArea}>
                <div className={styles.dialogContent} data-padding={!disablePadding}>
                  {renderContent ? renderContent(contextValue) : content}
                </div>
              </ScrollArea>
            )}
          </DialogContextProvider>
          {showFooter && (
            <div className={styles.dialogFooter}>
              {!preventCancel && (
                <BaseDialog.Close render={(props) => (
                  <Button {...props} text={cancelText ?? 'Cancel'} variant="shaded" intent="secondary" disabled={disabled} />
                )} />
              )}
              {actions?.length ? actions.map((action, i) => (
                <Button
                  {...action}
                  key={`action_${i}`}
                  disabled={disabled || action.disabled}
                  tabIndex={0}
                  onClick={() => action.onClick ? action.onClick(id) : undefined}
                />
              )) : (
                <BaseDialog.Close render={(props) => (
                  <Button {...props} text={confirmText ?? 'Confirm'} intent="primary" disabled={disabled} />
                )} />
              )}
            </div>
          )}
          {child && (
            <Dialog {...child} nested={children} />
          )}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
};
