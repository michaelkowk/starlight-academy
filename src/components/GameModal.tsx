import React, { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

interface GameModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  lightDismiss?: boolean;
}

/**
 * Accessible native <dialog> modal following Modern Web Guidance:
 * - showModal() for top-layer + inert backdrop + native Esc handling
 * - closedby="any" progressive enhancement with pointer fallback
 * - No redundant role="dialog" or aria-modal
 */
export const GameModal: React.FC<GameModalProps> = ({
  open,
  onClose,
  title,
  children,
  lightDismiss = true,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    // Fallback light dismiss for browsers without closedBy support (e.g. Safari)
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (lightDismiss && !('closedBy' in HTMLDialogElement.prototype)) {
        pressedOutside = isOutside(e);
      }
    };
    const onPointerUp = (e: PointerEvent) => {
      if (lightDismiss && !('closedBy' in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, [lightDismiss, onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...(lightDismiss ? ({ closedby: 'any' } as Record<string, string>) : {})}
    >
      <div className="duo-card anim-pop relative w-[min(92vw,470px)] max-h-[86dvh] overflow-y-auto p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h1 id={titleId} className="text-xl sm:text-2xl font-bold text-[var(--theme-ink)]">
            {title}
          </h1>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="关闭弹窗"
            className="duo-btn duo-btn-soft !min-w-[44px] !min-h-[44px] !p-2 !rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
};
