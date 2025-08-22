"use client";

import React from "react";
interface IInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const InputCustom: React.FC<IInputProps> = ({
  label,
  error,
  className,
  ...props
}) => {
  return (
    <div className="relative w-full">
      <input
        {...props}
        className={`peer w-full px-4 pt-5 pb-2 border rounded-full border-gray-300 
          dark:bg-neutral-800 dark:text-white 
          focus:outline-none focus:ring-2 focus:border-transparent focus:ring-blue-500 ${className}`}
        placeholder=""
      />
      {label && (
        <label
          className={`
            absolute left-4 text-gray-500 
            pointer-events-none
            transition-all duration-200 ease-in-out
            transform
            peer-placeholder-shown:top-1/2 
            peer-placeholder-shown:-translate-y-1/2 
            peer-placeholder-shown:text-base
            peer-placeholder-shown:text-gray-400

            peer-focus:top-2 
            peer-focus:text-xs 
            peer-focus:text-blue-500 
            peer-focus:-translate-y-0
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
