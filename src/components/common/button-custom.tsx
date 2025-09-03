import React from "react";

type TButton = {
  label?: string;
  onClick?: () => void;
  variant?: "circle" | "pill" | "default" | "outline" | "filter" | "icon";
  icon?: React.ReactNode;
  disabled?: boolean;
  color?: "green" | "red" | "blue" | "yellow" | "gray";
  size?: "sm" | "md" | "lg";
};

export default function ButtonCustom({
  label,
  onClick,
  variant = "default",
  icon,
  disabled = false,
  color = "gray",
  size = "md",
}: TButton) {
  const baseStyle =
    "inline-flex items-center justify-center font-medium transition-colors duration-200 cursor-pointer border disabled:opacity-50 disabled:cursor-not-allowed";

  const colorMap: Record<
    string,
    { fill: string; filter: string; outline?: string }
  > = {
    gray: {
      fill: "bg-gray-100 text-gray-800 border-gray-300 hover:bg-gray-300 dark:bg-gray-600 dark:text-white dark:border-gray-600 dark:hover:bg-gray-500",
      filter: "bg-gray-100/50 text-gray-800 border-gray-400 hover:bg-gray-200/30 dark:bg-gray-600/20 dark:text-white dark:border-gray-400 dark:hover:bg-gray-500/20",
      outline: "bg-transparent text-gray-800 border-gray-300 hover:bg-gray-100 dark:text-white dark:border-gray-600 dark:hover:bg-gray-600",
    },
    green: {
      fill: "bg-green-500 text-white border-green-500 hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700",
      filter: "bg-green-500/20 text-green-700 border-green-500 hover:bg-green-600/30 dark:text-green-300 dark:border-green-400",
      outline: "bg-transparent text-green-600 border-green-500 hover:bg-green-100 dark:text-green-300 dark:border-green-400",
    },
    red: {
      fill: "bg-red-500 text-white border-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700",
      filter: "bg-red-500/20 text-red-700 border-red-500 hover:bg-red-600/30 dark:text-red-300 dark:border-red-400",
      outline: "bg-transparent text-red-600 border-red-500 hover:bg-red-100 dark:text-red-300 dark:border-red-400",
    },
    blue: {
      fill: "bg-blue-500 text-white border-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700",
      filter: "bg-blue-500/20 text-blue-700 border-blue-500 hover:bg-blue-600/30 dark:text-blue-300 dark:border-blue-400",
      outline: "bg-transparent text-blue-600 border-blue-500 hover:bg-blue-100 dark:text-blue-300 dark:border-blue-400",
    },
    yellow: {
      fill: "bg-yellow-400 text-black border-yellow-400 hover:bg-yellow-500 dark:bg-yellow-500 dark:text-black dark:hover:bg-yellow-600",
      filter: "bg-yellow-400/20 text-yellow-700 border-yellow-400 hover:bg-yellow-500/30 dark:text-yellow-200 dark:border-yellow-400",
      outline: "bg-transparent text-yellow-600 border-yellow-400 hover:bg-yellow-100 dark:text-yellow-200 dark:border-yellow-400",
    },
  };

  const sizeMap: Record<string, string> = {
    sm: "text-sm px-3 py-1.5",
    md: "text-base px-5 py-2.5",
    lg: "text-lg px-7 py-3.5",
  };

  const circleSizeMap: Record<string, string> = {
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-12 h-12 text-lg",
  };

  const variants: Record<string, string> = {
    default: `${sizeMap[size]} ${colorMap[color].fill} rounded-md`,
    pill: `w-full ${sizeMap[size]} ${colorMap[color].fill} rounded-full`,
    circle: `${circleSizeMap[size]} ${colorMap[color].fill} rounded-full`,
    outline: `${sizeMap[size]} ${colorMap[color].outline || colorMap[color].fill} rounded-md`,
    filter: `${sizeMap[size]} ${colorMap[color].filter} rounded-md`,
    icon: `${circleSizeMap[size]} ${colorMap[color].fill} rounded-full`,
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]}`}
      disabled={disabled}
    >
      {icon && <span className="flex items-center justify-center mr-2">{icon}</span>}
      {label}
    </button>
  );
}
