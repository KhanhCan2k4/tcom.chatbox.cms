import { Role } from "../../constants/enum";

type TTabOption = string | { label: string; value: string };
type TFilterTabsProps = {
  label?: string;
  tabs: TTabOption[];
  selectedTabs: string[];
  onSelectTab?: (tabs: string[]) => void;
  multi?: boolean;
  isDisabled?: boolean;
};

export default function FilterTabs({
  label,
  tabs,
  selectedTabs,
  onSelectTab,
  multi = false,
  isDisabled = false,
}: TFilterTabsProps) {
  const getValue = (tab: TTabOption) =>
    typeof tab === "string" ? tab : tab.value;

  const getLabel = (tab: TTabOption) =>
    typeof tab === "string" ? tab : tab.label;

  const handleClick = (tab: TTabOption) => {
    if (isDisabled) return;
    if (!onSelectTab) return;
    const value = getValue(tab);

    if (multi) {
      if (selectedTabs.includes(value)) {
        onSelectTab(selectedTabs.filter((t) => t !== value));
      } else {
        onSelectTab([...selectedTabs, value]);
      }
    } else {
      if (selectedTabs.includes(value)) {
        onSelectTab([]);
      } else {
        onSelectTab([value]);
      }
    }
  };

  return (
    <div className="flex flex-col gap-1">
      {label && <label className="font-medium">{label}</label>}
      <div className={`${label && "mt-2"} flex items-center flex-wrap gap-3 `}>
        {tabs.map((tab) => {
          const value = getValue(tab);
          const label = getLabel(tab);
          if (label == Role.SuperAdmin) {
            return null;
          }

          return (
            <button
              key={value}
              type="button"
              onClick={() => handleClick(tab)}
              disabled={isDisabled}
              className={`capitalize text-sm transition-colors border  dark:border-gray-600 rounded-md py-2 px-3 min-w-16 hover:cursor-pointer ${
                selectedTabs.includes(value)
                  ? "text-black dark:text-white border-black"
                  : "text-gray-400 hover:text-black dark:hover:text-white "
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
