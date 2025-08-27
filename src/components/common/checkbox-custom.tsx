import clsx from "clsx";
import type { ICheckboxProps } from "../../constants/interfaces";
import Icons from "../../constants/icons";

export default function CheckboxCustom({
  variant = "default",
  onChange,
  checked,
}: ICheckboxProps) {
  return (
    <>
      <label className="inline-flex items-center justify-center cursor-pointer">
        <input
          type="checkbox"
          className="peer hidden"
          onChange={onChange}
          checked={checked}
        />
        <Icons.CheckboxIcon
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
        />
      </label>
    </>
  );
}
