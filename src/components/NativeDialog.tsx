import { ReactNode, useCallback, useEffect, useRef } from 'react';

let supportsDisplayTransition: boolean | undefined;

/**
 * Firefox 등 일부 브라우저는 CSS.supports('transition-behavior', 'allow-discrete')가 true여도
 * 실제 display: block -> none 전환 시 퇴장 애니메이션을 유지하지 못한다.
 * 임시 노드로 computed display가 즉시 none으로 떨어지는지 1회만 실측해 캐시한다.
 */
function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

/**
 * Top-layer 퇴장 애니메이션을 보장하며 dialog를 닫는다.
 * 네이티브 overlay/display 트랜지션이 불가능한 브라우저에서는 data-closing 속성을 부여해
 * CSS 퇴장 애니메이션이 끝날 때까지 open 상태를 유지한 뒤 dialog.close()를 호출한다.
 */
async function closeTopLayer(element: HTMLDialogElement) {
  if (!element.open) return;

  if (!supportsTopLayerExit()) {
    element.setAttribute('data-closing', '');
    const animations = element.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 400)),
      ]);
    }
    if (!element.hasAttribute('data-closing')) return;
    element.removeAttribute('data-closing');
  }

  if (element.open) {
    element.close();
  }
}

interface NativeDialogProps {
  isOpen: boolean;
  onClose: () => void;
  ariaLabelledBy: string;
  className?: string;
  children: ReactNode;
}

/**
 * Modern Web Guidance 기반 네이티브 <dialog> 모달 래퍼.
 * - showModal() 기반 top-layer 렌더링 및 포커스 트랩
 * - closedby="any" + 미지원 브라우저(Safari 등) light-dismiss 폴백
 * - top-layer 퇴장 애니메이션 폴백(data-closing)
 */
export function NativeDialog({
  isOpen,
  onClose,
  ariaLabelledBy,
  className = '',
  children,
}: NativeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const requestAnimatedClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      onClose();
      return;
    }
    void closeTopLayer(dialog);
  }, [onClose]);

  // open 상태 동기화
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.removeAttribute('data-closing');
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      void closeTopLayer(dialog);
    }
  }, [isOpen]);

  // 네이티브 cancel(ESC / light-dismiss) & close 이벤트, Safari closedby 폴백 연결
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      event.preventDefault();
      requestAnimatedClose();
    };

    const handleClose = () => {
      onClose();
    };

    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('close', handleClose);

    // closedby 미지원 브라우저용 light-dismiss 폴백
    const handleFallbackClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (isDialogContent) return;
      requestAnimatedClose();
    };

    const hasClosedBy = 'closedBy' in HTMLDialogElement.prototype;
    if (!hasClosedBy) {
      dialog.addEventListener('click', handleFallbackClick);
    }

    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('close', handleClose);
      if (!hasClosedBy) {
        dialog.removeEventListener('click', handleFallbackClick);
      }
    };
  }, [onClose, requestAnimatedClose]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={ariaLabelledBy}
      className={`ow-dialog no-print ${className}`}
    >
      {children}
    </dialog>
  );
}
