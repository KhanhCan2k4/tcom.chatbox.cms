import React from "react";

type TButton = {
  label?: string;
  onClick?: () => void;
  variant?: "circle" | "pill" | "default";
  icon?: React.ReactNode;
  disabled?: boolean;
};

export default function ButtonCustom({
  label,
  onClick,
  variant = "default",
  icon,
  disabled = false,
}: TButton) {
  const baseStyle =
    "inline-flex items-center justify-center font-medium transition-colors duration-200 cursor-pointer rounded-full disabled:opacity-50 disabled:cursor-not-allowed";

  const variants: Record<string, string> = {
    default:
      "px-8 py-3 border border-gray-300 bg-white text-gray-800 hover:bg-gray-50 dark:bg-transparent dark:text-white dark:border-gray-600 dark:hover:bg-gray-800",
    pill: "w-full px-8 py-3 bg-black text-white hover:opacity-90",
    circle:
      "w-10 h-10 p-0 border border-gray-300 bg-white text-gray-800 hover:bg-gray-50 dark:bg-transparent dark:text-white dark:border-gray-600 dark:hover:bg-gray-800",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${disabled ? "opacity-50" : ""}`}
      disabled={disabled}
    >
      {icon && (
        <span
          className={label ? "mr-2 flex items-center" : "flex items-center"}
        >
          {icon}
        </span>
      )}
      {label}
    </button>
  );
}
