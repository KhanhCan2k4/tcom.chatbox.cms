type TSettingFilterProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
};

export default function SettingFilter({
  searchValue,
  onSearchChange,
}: TSettingFilterProps) {
  return (
    <div className="flex gap-3 mb-4">
      <div className="w-[40%]">
        <input
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          type="text"
          placeholder="Search by key"
          className="text-sm border border-gray-200 dark:border-gray-600 rounded p-2 w-full"
        />
      </div>
    </div>
  );
}
