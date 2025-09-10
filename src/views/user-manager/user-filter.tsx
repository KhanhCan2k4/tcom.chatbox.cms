import FilterTabs from "../../components/common/filter-tabs";

type TUserFilterProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
  selectedStatus: string[];
  onSelectStatus: (newSelected: string[]) => void;
  activeCount: number;
  blockCount: number;
};

export default function UserFilter({
  searchValue,
  onSearchChange,
  selectedStatus,
  onSelectStatus,
  activeCount,
  blockCount,
}: TUserFilterProps) {
  return (
    <div className="flex gap-3 mb-4">
      <div className="w-[40%]">
        <input
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          type="text"
          placeholder="Search by name or email"
          className="text-sm border border-gray-200 dark:border-gray-600 rounded p-2 w-full"
        />
      </div>
      <div>
        <FilterTabs
          tabs={["active", "block"]}
          selectedTabs={selectedStatus}
          onSelectTab={onSelectStatus}
          multi={true}
        />
      </div>
      {/* <div className="mt-6">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="text-blue-600 col-span-1 border border-gray-200 dark:border-gray-600 rounded flex justify-between my-auto py-3 px-2">
            <span className="font-bold">Active</span>
            <div className="text-center font-semibold">{activeCount}</div>
          </div>

          <div className="text-red-500 col-span-1 border border-gray-200 dark:border-gray-600 rounded flex justify-between my-auto py-3 px-2">
            <span className="font-bold">Block</span>
            <div className="text-center font-semibold">{blockCount}</div>
          </div>
        </div>
      </div> */}
    </div>
  );
}
