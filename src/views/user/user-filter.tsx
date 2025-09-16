import USER_STATUS from "../../constants/user-status";

const tabs = [
  { value: USER_STATUS.ACTIVE, label: "Active" },
  { value: USER_STATUS.BLOCKED, label: "Blocked" },
];

type TUserFilterProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
  selectedStatus: number;
  onStatusChange: (value: number) => void;
};

export default function UserFilter({
  searchValue,
  selectedStatus,
  onSearchChange,
  onStatusChange,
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
        <div className="flex flex-col gap-1">
          <div className={`flex items-center flex-wrap gap-3 `}>
            {tabs.map((tab) => {
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => onStatusChange(tab.value)}
                  className={`capitalize text-sm transition-colors border dark:border-gray-600 
                  rounded-md py-2 px-4 h-10 hover:cursor-pointer flex-1 ${
                    selectedStatus === tab.value
                      ? `text-gray-600 font-bold border-2 border-gray-500 bg-gray-200 hover:bg-gray-300`
                      : `border-2 border-gray-300`
                  }
                `}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
