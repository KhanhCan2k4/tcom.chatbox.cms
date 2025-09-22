import type { TTagPage } from "../../constants/types";

export default function TagPageCustom({ title }: TTagPage) {
  return (
    <div className="flex justify-between items-stretch pb-6 border-b border-gray-300">
      <div className="flex flex-col justify-between gap-3">
        <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
      </div>
    </div>
  );
}
