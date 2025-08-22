import React from "react";

type TButton = {
  label?: string;
  onClick?: () => void;
  variant?: "circle" | "pill" | "default";
  icon?: React.ReactNode;
  disabled?: boolean;
  color?: "green" | "red" | "blue" | "yellow" | "gray";
};

export default function ButtonCustom({
  label,
  onClick,
  variant = "default",
  icon,
  disabled = false,
  color = "gray",
}: TButton) {
  const baseStyle =
    "inline-flex items-center justify-center font-medium transition-colors duration-200 cursor-pointer border rounded-full disabled:opacity-50 disabled:cursor-not-allowed";
  const colorMap: Record<string, string> = {
    gray: "bg-gray-100 text-gray-800 border-gray-300 hover:bg-gray-300 dark:bg-gray-600 dark:text-white dark:border-gray-600 dark:hover:bg-gray-500",
    green:
      "bg-green-500 text-white border-green-500 hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700",
    red: "bg-red-500 text-white border-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700",
    blue: "bg-blue-500 text-white border-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700",
    yellow:
      "bg-yellow-400 text-black border-yellow-400 hover:bg-yellow-500 dark:bg-yellow-500 dark:text-black dark:hover:bg-yellow-600",
  };

  const variants: Record<string, string> = {
    default: `px-8 py-3 ${colorMap[color]}`,
    pill: `w-full px-8 py-3 ${colorMap[color]}`,
    circle: `w-10 h-10 p-0 ${colorMap[color]}`,
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]}`}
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
