import FilterTabs from "../../components/common/filter-tabs";
import { ROLES } from "../../constants/user-constants";

type TUserFilterProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
  selectedRoles: string[];
  onSelectRoles: (newSelected: string[]) => void;
  selectedStatus: string[];
  onSelectStatus: (newSelected: string[]) => void;
  activeCount: number;
  blockCount: number;
};

export default function UserFilter({
  searchValue,
  onSearchChange,
  selectedRoles,
  onSelectRoles,
  selectedStatus,
  onSelectStatus,
  activeCount,
  blockCount,
}: TUserFilterProps) {
  return (
    <div className="col-span-4 flex flex-col h-fit">
      <input
        value={searchValue}
        onChange={(e) => onSearchChange(e.target.value)}
        type="text"
        placeholder="Search by name or email"
        className="border border-gray-200 dark:border-gray-600 rounded-md p-2 w-full"
      />
      <div className="mt-3">
        <FilterTabs
          label="Role"
          tabs={ROLES}
          selectedTabs={selectedRoles}
          onSelectTab={onSelectRoles}
          multi={true}
        />
      </div>
      <div className="mt-3">
        <FilterTabs
          label="Status"
          tabs={["active", "block"]}
          selectedTabs={selectedStatus}
          onSelectTab={onSelectStatus}
          multi={true}
        />
      </div>
      <div className="mt-6">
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
      </div>
    </div>
  );
}
