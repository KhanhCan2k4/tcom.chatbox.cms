type TFilterTabsProps = {
  label: string;
  tabs: string[];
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
  const handleClick = (tab: string) => {
    if (isDisabled) return;
    if (!onSelectTab) return;
    if (multi) {
      if (selectedTabs.includes(tab)) {
        onSelectTab(selectedTabs.filter((t) => t !== tab));
      } else {
        onSelectTab([...selectedTabs, tab]);
      }
    } else {
      if (selectedTabs.includes(tab)) {
        onSelectTab([]);
      } else {
        onSelectTab([tab]);
      }
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <label className="font-medium">{label}</label>
      <div className="mt-2 flex items-center flex-wrap gap-2 ">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleClick(tab)}
            disabled={isDisabled}
            className={`capitalize text-sm transition-colors border border-gray-200 dark:border-gray-600  rounded px-3 py-2 min-w-16 ${
              selectedTabs.includes(tab)
                ? "text-black dark:text-white font-semibold underline"
                : "text-gray-400 hover:text-black dark:hover:text-white "
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}
