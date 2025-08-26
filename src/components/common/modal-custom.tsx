import type { TButton } from "../../constants/types";
import ButtonCustom from "./button-custom";

interface ModalProps {
  title: string;
  description?: string;
  open: boolean;
  onClose: () => void;
  children?: React.ReactNode;
  buttons?: TButton[];
}

export default function ModalCustom({
  title,
  description,
  open,
  onClose,
  children,
  buttons = [],
}: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white dark:bg-neutral-800 dark:text-white  rounded-xl shadow-lg w-[400px] p-6 space-y-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        {description && <p className="text-sm text-gray-500">{description}</p>}

        <div>{children}</div>

        <div className="flex justify-end gap-2">
          {buttons.map((btn, index) => (
            <ButtonCustom
              key={index}
              variant={"outline"}
              onClick={btn.onClick}
              label={btn.label}
              color={btn.color}
              size={btn.size}
              disabled={btn.disabled}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
