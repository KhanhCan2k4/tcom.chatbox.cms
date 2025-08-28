import type { IModalProps } from "../../constants/interfaces";
import ButtonCustom from "./button-custom";

export default function ModalCustom({
  title,
  description,
  open,
  size = "md",
  onClose,
  children,
  buttons = [],
}: IModalProps) {
  if (!open) return null;

  const sizeVariant: Record<string, string> = {
    sm: "w-[300px] max-w-[90%]",
    md: "w-[400px] max-w-[95%]",
    lg: "w-[600px] max-w-[95%]",
    xl: "w-[800px] max-w-[95%]",
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div
        className={`bg-white dark:bg-neutral-800 dark:text-white rounded-xl shadow-lg p-6 space-y-4 ${sizeVariant[size]}`}
      >
        <h2 className="text-lg font-semibold">{title}</h2>
        {description && <p className="text-sm text-gray-500">{description}</p>}
        <>{children}</>
        <div className="flex justify-end gap-2">
          {buttons.map((btn, index) => (
            <ButtonCustom
              key={index}
              variant="outline"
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
