import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

interface ModalDialogProps {
  isOpen: boolean;
  children: ReactNode;
}

export default function ModalDialog({ isOpen, children }: ModalDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const dialog = ref.current;
    if (!dialog) {
      return;
    }
    dialog.showModal();
    return () => {
      dialog.close();
    };
  }, [isOpen]);

  return <dialog ref={ref}>{children}</dialog>;
}
