import React from "react";

interface IInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  sizes?: "sm" | "md" | "lg" | "xs";
  bgColor?: "white" | "gray" | "blue" | "transparent"; // thêm lựa chọn
}

const sizeClasses: Record<string, string> = {
  xs: "px-2 pt-3 pb-1 text-xs",
  sm: "px-3 pt-4 pb-1 text-sm",
  md: "px-4 pt-5 pb-2 text-base",
  lg: "px-5 pt-6 pb-3 text-lg",
};

const bgClasses: Record<string, string> = {
  white: "bg-white dark:bg-neutral-800",
  gray: "bg-gray-100 dark:bg-neutral-700",
  blue: "bg-blue-50 dark:bg-blue-900",
  transparent: "bg-transparent",
};

const InputCustom: React.FC<IInputProps> = ({
  label,
  error,
  className = "",
  sizes = "md",
  bgColor = "white",
  ...props
}) => {
  return (
    <div className="relative w-full">
      <input
        {...props}
        className={`peer w-full border border-gray-300 rounded-full
          dark:text-white
          focus:outline-none focus:ring-2 focus:border-transparent focus:ring-blue-500
          ${sizeClasses[sizes]} ${bgClasses[bgColor]} ${className}`}
        placeholder=""
      />
      {label && (
        <label
          className={`
            absolute left-4 text-gray-500 pointer-events-none
            transition-all duration-200 ease-in-out
            transform

            top-1/2 -translate-y-1/2 text-base

            peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:text-blue-500
            peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:-translate-y-1/2 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-blue-500

            ${bgColor === "transparent" ? "px-0" : "px-1"}
            ${bgClasses[bgColor]}
          `}
        >
          {label}
        </label>
      )}
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default InputCustom;
