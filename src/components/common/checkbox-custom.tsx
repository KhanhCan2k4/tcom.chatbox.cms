import React from "react";
import clsx from "clsx";

type CheckboxVariant = "default" | "success" | "danger";

interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  variant?: CheckboxVariant;
  checked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
}

export default function CheckboxCustom({
  variant = "default",
  onChange,
  checked,
}: CheckboxProps) {
  return (
    <>
      <label className="inline-flex items-center justify-center cursor-pointer">
        <input
          type="checkbox"
          className="peer hidden"
          onChange={onChange}
          checked={checked}
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          className={clsx(
            "w-5 h-5 flex-shrink-0 block text-transparent bg-transparent border-2 rounded-sm border-gray-400 transition-colors",
            {
              "peer-checked:text-gray-600 peer-checked:border-gray-600":
                variant === "default",
              "peer-checked:text-green-600 peer-checked:border-green-600":
                variant === "success",
              "peer-checked:text-red-600 peer-checked:border-red-600":
                variant === "danger",
            },
          )}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m4.5 12.75 6 6 9-13.5"
          />
        </svg>
      </label>
    </>
  );
}
