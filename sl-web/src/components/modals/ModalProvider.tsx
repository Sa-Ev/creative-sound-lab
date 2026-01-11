import React, {createContext, ReactNode, useContext, useState} from "react";
import styles from "src/components/modals/ModalProvider.module.scss";

export interface AlertModal {
  type: "alert";
  title?: string;
  message?: string;
}

export interface ConfirmModal {
  type: "confirm";
  title?: string;
  message?: string;
}

export interface PromptModal {
  type: "prompt";
  title?: string;
  message?: string;
  placeholder?: string;
  inputType?: "text" | "password";
}

export type ModalState = AlertModal | ConfirmModal | PromptModal;

interface ModalContextValue {
  showModal: (config: ModalState) => Promise<string | boolean | null>;
}

const ModalContext = createContext<ModalContextValue | undefined>(undefined);

export function useModal(): ModalContextValue {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("ModalProvider not found");
  }

  return ctx;
}

export function ModalProvider({children}: { children: ReactNode }) {
  const [modal, setModal] = useState<ModalState | null>(null);
  const [resolver, setResolver] = useState<
    ((value: string | boolean | null) => void) | null
      >(null);

  const showModal = (config: ModalState) =>
    new Promise<string | boolean | null>((resolve) => {
      setModal(config);
      setResolver(() => resolve);
    });

  const close = () => {
    setModal(null);
    setResolver(null);
  };

  const handleConfirm = () => {
    if (!resolver) {
      return;
    }
    if (modal?.type === "prompt") {
      const input = document.getElementById("prompt-input") as HTMLInputElement;
      resolver(input?.value ?? null);
    } else if (modal?.type === "confirm") {
      resolver(true);
    } else {
      resolver(null);
    }
    close();
  };

  const handleCancel = () => {
    if (!resolver) {
      return;
    }
    if (modal?.type === "confirm" || modal?.type === "prompt") {
      resolver(modal.type === "prompt" ? null : false);
    }
    close();
  };

  return (
    <ModalContext.Provider value={{showModal}}>
      {children}

      {modal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            {modal.title && <h3 className={styles.modalTitle}>
              {modal.title}
            </h3>}
            {/* Если title не передан, показываем дефолтный */}
            {!modal.title && modal.type === "confirm" && <h3 className={styles.modalTitle}>
              Bestätigen
            </h3>}
            {!modal.title && modal.type === "prompt" && <h3 className={styles.modalTitle}>
              Eingabe
            </h3>}
            {!modal.title && modal.type === "alert" && <h3 className={styles.modalTitle}>
              Info
            </h3>}
            {modal.message && <p className={styles.message}>
              {modal.message}
            </p>}

            {modal.type === "prompt" && (
              <input
                id="prompt-input"
                type={modal.inputType || "text"}
                placeholder={modal.placeholder}
                className={styles.modalInput}
              />
            )}

            <div className={styles.modalButtons}>
              {modal.type !== "alert" && (
                <button
                  className={`${styles.modalButton} ${styles.modalButtonSecondary}`}
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              )}
              <button
                className={`${styles.modalButton} ${styles.modalButtonPrimary}`}
                onClick={handleConfirm}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </ModalContext.Provider>
  );
}
