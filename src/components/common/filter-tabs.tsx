import { Role } from "../../constants/enum";

export type TTab = {
  value: string;
  label: string;
};
type TFilterTabProps = {
  tabs: TTab[];
  selectedTab: string;
  onSelect: (value: string) => void;
};

export default function FilterTabs({
  tabs,
  selectedTab,
  onSelect,
}: TFilterTabProps) {
  return (
    <div className="flex flex-col gap-1">
      <div className={`flex items-center flex-wrap gap-3 `}>
        {tabs.map((tab) => {
          if (tab.label === Role.SuperAdmin) return null;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => onSelect(tab.value)}
              className={`
              capitalize text-sm transition-colors border dark:border-gray-600 rounded-md py-2 px-3 min-w-16 hover:cursor-pointer 
              ${
                selectedTab === tab.value
                  ? "text-gray-800 border-2 border-gray-500 bg-gray-200 hover:bg-gray-300"
                  : "border-2 border-gray-300"
              }
              `}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
