type TFilterTabsProps = {
  label: string;
  tabs: string[];
  selectedTabs: string[];
  onSelectTab: (tabs: string[]) => void;
};

export default function FilterTabs({
  label,
  tabs,
  selectedTabs,
  onSelectTab,
}: TFilterTabsProps) {
  const handleClick = (tab: string) => {
    if (selectedTabs.includes(tab)) {
      onSelectTab(selectedTabs.filter((t) => t !== tab));
    } else {
      onSelectTab([...selectedTabs, tab]);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <label className="font-medium">{label}</label>
      <div className="mt-2 flex flex-wrap items-center gap-2 border border-gray-200 dark:border-gray-600  rounded px-3 py-2 bg-transparent">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleClick(tab)}
            className={`text-sm transition-colors ${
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
