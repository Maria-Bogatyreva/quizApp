import './popup.scss'
import type {ReactElement, ReactNode} from "react";
import * as Dialog from "@radix-ui/react-dialog";

interface PopupProps {
  trigger: ReactElement;
  children: ReactNode;
  className?: string;
}

const Popup = ({trigger, children, className = ""}: PopupProps) => {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="popup-overlay">
          <Dialog.Content className={`popup ${className}`}>
            <Dialog.Close asChild>
              <button className="popup__close" type="button" aria-label="Закрыть">
                ×
              </button>
            </Dialog.Close>
            {children}
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export {Title as PopupTitle, Description as PopupDescription} from "@radix-ui/react-dialog";
export default Popup
