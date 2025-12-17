import {type PromptModal, useModal} from "src/components/modals/ModalProvider";

export function useAlert() {
  const {showModal} = useModal();

  return (msg: string, title?: string) =>
    showModal({type: "alert", message: msg, title});
}

export function useConfirm() {
  const {showModal} = useModal();

  return (msg: string, title?: string) =>
    showModal({type: "confirm", message: msg, title});
}

export function usePrompt() {
  const {showModal} = useModal();

  return (
    msg: string,
    placeholder = "",
    title?: string,
    inputType: PromptModal["inputType"] = "text",
  ) =>
    showModal({type: "prompt", message: msg, title, placeholder, inputType});
}
