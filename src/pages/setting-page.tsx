import { useEffect, useState } from "react";
import { CardCustom, ModalCustom, TagPageCustom } from "../components/common";
import { Permission } from "../constants/enum";
import { useCan } from "../hooks/auth/use-can";
import { usePagination } from "../hooks/pagination/use-pagination";
import SettingFilter from "../views/setting/setting-filter";
import { useSettings, useUpdateSetting } from "../hooks/setting/use-setting";
import Pagination from "../components/common/pagination";
import useDebounce from "../hooks/use-debounce";
import SettingTable from "../views/setting/setting-table";
import { type TSetting, type TSettingPayload } from "../api/setting-api";
import { castValue } from "../utils/cast-value";
import SettingValueInput from "../views/setting/setting-value-input";

function SettingPage() {
  const { can } = useCan();
  const updateSetting = useUpdateSetting();
  const { page, size, searchKey, keyword, handlePageChange, status } =
    usePagination(5, "search", 1);
  const [searchValue, setSearchValue] = useState(searchKey ? keyword : "");
  const { result, isLoading } = useSettings(page, size, searchValue.trim());
  const debouncedSearch = useDebounce(searchValue, 500);
  const [editingSetting, setEditingSetting] = useState<
    (TSettingPayload & { key: string; type: string }) | undefined
  >();
  const [showForm, setShowForm] = useState(false);

  const handleOpenEdit = (setting: TSetting) => {
    setEditingSetting({
      ...setting,
      value: castValue(setting.value),
    });
    setShowForm(true);
  };

  const handleUpdateSetting = () => {
    if (!editingSetting || !can(Permission.Setting_Update)) return;

    const payload: TSettingPayload = {
      id: editingSetting.id,
      value: editingSetting.value + "",
      description: editingSetting.description,
    };
    updateSetting.mutate({ payload }, { onSuccess: () => setShowForm(false) });
  };

  const handleInputValue = (value: string) => {
    if (!editingSetting) return;

    setEditingSetting({
      ...editingSetting,
      value: castValue(value),
    });
  };

  useEffect(() => {
    handlePageChange(1, size, debouncedSearch.trim());
  }, [debouncedSearch, size]);

  return (
    <>
      <div className="flex flex-col">
        <TagPageCustom title="Settings" />

        <div className="flex-1 pt-6">
          <CardCustom
            title="Settings Manager"
            className="col-span-8 flex flex-col h-full"
          >
            <SettingFilter
              searchValue={searchValue}
              onSearchChange={setSearchValue}
            />
            {isLoading ? (
              <div>Loading...</div>
            ) : (
              <>
                <SettingTable
                  settings={result?.data ?? []}
                  onEdit={handleOpenEdit}
                />
                <Pagination
                  page={page}
                  total={result?.total ?? 0}
                  size={size}
                  onPageChange={(newPage) =>
                    handlePageChange(
                      newPage,
                      size,
                      debouncedSearch.trim(),
                      status,
                    )
                  }
                />
              </>
            )}
          </CardCustom>
        </div>
      </div>
      <ModalCustom
        title={`Edit Setting: ${editingSetting?.key}`}
        open={showForm}
        onClose={() => setShowForm(false)}
        size="xl"
        buttons={[
          {
            label: "Cancel",
            onClick: () => {
              setShowForm(false);
              setEditingSetting(undefined);
            },
            variant: "outline",
            size: "sm",
          },
          {
            label: "Save",
            color: "green",
            onClick: handleUpdateSetting,
            variant: "outline",
            size: "sm",
          },
        ]}
      >
        <div className="flex flex-col gap-6">
          <label htmlFor="key" className="block">
            <span className="block text-base font-medium text-gray-700 dark:text-gray-300 mb-1">
              Setting Key
            </span>
            <input
              id="key"
              type="text"
              placeholder="Optional custom name (no spaces)"
              value={editingSetting?.key}
              readOnly
              className="w-full px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600
            bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-gray-100
            placeholder-gray-400 dark:placeholder-gray-500
            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            outline-none transition-all shadow-sm"
            />
          </label>

          <div className="block">
            <span className="block text-base font-medium text-gray-700 mb-1">
              Setting Value
            </span>
            <SettingValueInput
              value={editingSetting?.value}
              type={editingSetting?.type as "string" | "boolean" | "number"}
              onChange={handleInputValue}
            />
          </div>
          <label htmlFor="desc" className="block">
            <span className="block text-base font-medium text-gray-700 mb-1">
              Description
            </span>
            <textarea
              id="desc"
              placeholder="Enter description"
              value={editingSetting?.description}
              onChange={(e) =>
                editingSetting &&
                setEditingSetting({
                  ...editingSetting,
                  description: e.target.value,
                })
              }
              rows={5}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600
        bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-gray-100
        placeholder-gray-400 dark:placeholder-gray-500
        focus:ring-2 focus:ring-blue-500 focus:border-blue-500
        outline-none transition-all shadow-sm resize-y"
            />
          </label>
        </div>
      </ModalCustom>
    </>
  );
}

export default SettingPage;
