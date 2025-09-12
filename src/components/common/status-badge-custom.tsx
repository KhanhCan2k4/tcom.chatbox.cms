import type { TStatusBadge } from "../../constants/types";

export default function StatusBadgeCustom({ status }: TStatusBadge) {
  const colors: Record<string, string> = {
    Active: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200",
    Block: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200",
    Indexed:
      "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200",
    Uploading:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200",
    Error: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200",
    Done: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200",
    Progressing:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200",
  };

  return (
    <span
      className={`inline-flex items-center justify-center 
        px-2 py-1.5 rounded-md min-w-[80px] 
        text-xs font-medium leading-none uppercase
        ${colors[status] || "bg-gray-200 text-gray-600"}`}
    >
      {status}
    </span>
  );
}
