import { useEffect, useMemo, useState } from "react";
import TagPageCustom from "../components/common/tag-page";
import CardCustom from "../components/common/card-custom";
import type { User } from "../models/user";
import LIMIT from "../constants/limit";
import USER_STATUS from "../constants/user-status";
import { useSearchParams } from "react-router-dom";
import type { IModal } from "../constants/interfaces";
import UserTable from "../views/user-manager/user-tablde";
import UserFilter from "../views/user-manager/user-filter";
import UserModals from "../views/user-manager/user-modals";
import MODAL_TYPES from "../constants/modal-type";
import { usePagination } from "../hooks/pagination/use-pagination";
import UserApi from "../api/user-api";

export default function UserPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [modal, setModal] = useState<IModal<User> | null>(null);
  const [searchValue, setSearchValue] = useState("");
  const [reloadFlag, setReloadFlag] = useState(0);

  // Lấy query param từ URL
  const [searchParams, setSearchParams] = useSearchParams();
  const { page, size, handlePageChange } = usePagination(LIMIT.USER);

  const search = searchParams.get("search") || undefined;
  const selectedRoles = useMemo(
    () => searchParams.getAll("role"),
    [searchParams],
  );
  const selectedStatus = useMemo(
    () => searchParams.getAll("status"),
    [searchParams],
  );

  useEffect(() => {
    (async () => {
      try {
        const res = await UserApi.getUsers({
          page,
          size,
          search,
          roles: selectedRoles,
          status: selectedStatus,
        });
        setUsers(res.data);
        setTotal(res.total);
      } catch (err) {
        console.error("Lỗi khi fetch users:", err);
      }
    })();
  }, [page, size, search, selectedRoles, selectedStatus, reloadFlag]);

  const handleSelectRoles = (newSelected: string[]) => {
    setSearchParams((prev) => {
      prev.delete("role");
      newSelected.forEach((r) => prev.append("role", r));
      prev.set("page", "1");
      return prev;
    });
  };

  const handleSelectStatus = (newSelected: string[]) => {
    setSearchParams((prev) => {
      prev.delete("status");
      const latest = newSelected[newSelected.length - 1];
      if (latest) {
        prev.set("status", latest);
      }
      prev.set("page", "1");
      return prev;
    });
  };

  const openModal = (type: string, user?: User, extra?: Partial<IModal>) => {
    setModal({
      type,
      data: user,
      onConfirm: () => setReloadFlag((prev) => prev + 1),
      ...extra,
    });
  };

  const openViewModal = (user: User) => openModal(MODAL_TYPES.VIEW, user);
  const openCreateModal = () => openModal(MODAL_TYPES.CREATE);
  const openEditModal = (user: User) => openModal(MODAL_TYPES.EDIT, user);
  const openDeleteModal = (user: User) => openModal(MODAL_TYPES.DELETE, user);
  const openBlockModal = (user: User) => {
    openModal(MODAL_TYPES.BLOCK, user, {
      content: {
        title:
          user.status === USER_STATUS.ACTIVE
            ? `Block ${user.fullname}?`
            : `Active ${user.fullname}?`,
        description:
          user.status === USER_STATUS.ACTIVE
            ? `Do you want to block this user ${user.fullname}?`
            : `Do you want to active this user ${user.fullname}?`,
      },
    });
  };

  useEffect(() => {
    if (searchValue.trim() != "") {
      const delayDebounce = setTimeout(() => {
        setSearchParams((prev) => {
          prev.set("search", searchValue);
          prev.set("page", "1");
          return prev;
        });
      }, 500);
      return () => clearTimeout(delayDebounce);
    }
  }, [searchValue]);

  return (
    <>
      <div className="flex flex-col">
        <TagPageCustom title="User Admin" />

        <div className="flex-1 pt-6">
          <div className="grid grid-cols-12 gap-6">
            <CardCustom
              title="Filters"
              className="col-span-4 flex flex-col h-fit"
            >
              <UserFilter
                searchValue={searchValue}
                onSearchChange={setSearchValue}
                selectedRoles={selectedRoles}
                onSelectRoles={handleSelectRoles}
                selectedStatus={selectedStatus}
                onSelectStatus={handleSelectStatus}
                activeCount={96}
                blockCount={2}
              />
            </CardCustom>

            <CardCustom
              title="User Manager"
              className="col-span-8 flex flex-col h-full"
              actions={[
                { label: "Create User", onClick: () => openCreateModal() },
                { label: "Export CSV" },
              ]}
            >
              <UserTable
                users={users}
                page={page}
                size={size}
                total={total}
                onPageChange={handlePageChange}
                onView={openViewModal}
                onBlock={openBlockModal}
                onEdit={openEditModal}
                onDelete={openDeleteModal}
              />
            </CardCustom>
          </div>
        </div>
      </div>
      <UserModals modal={modal} setModal={setModal} />
    </>
  );
}
