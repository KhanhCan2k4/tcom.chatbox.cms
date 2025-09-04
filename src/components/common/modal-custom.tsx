import Icons from "../../constants/icons";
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
  isLoading = false,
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
        className={`relative overflow-hidden bg-white dark:bg-neutral-800 dark:text-white rounded-xl shadow-lg p-6 space-y-4 ${sizeVariant[size]}`}
      >
        {isLoading && (
          <div className="bg-black/7 absolute inset-0 m-0 z-20 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-8 h-8 border-3 border-t-blue-500 border-gray-300 rounded-full animate-spin"></div>
            </div>
          </div>
        )}
        <div className="flex justify-between">
          <h2 className="text-xl font-boldtext-xl font-semibold dark:text-gray-200 text-gray-900">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            <Icons.IoClose size={20} />
          </button>
        </div>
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
