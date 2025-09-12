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
import { Permission } from "../constants/enum";
import { useCan } from "../hooks/auth/use-can";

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
  const selectedStatus = useMemo(
    () => searchParams.getAll("status"),
    [searchParams],
  );
  const { can } = useCan();
  useEffect(() => {
    (async () => {
      try {
        const res = await UserApi.getUsers({
          page,
          size,
          search,
          status: selectedStatus,
        });
        setUsers(res.data);
        setTotal(res.total);
      } catch (err) {
        console.error("Lỗi khi fetch users:", err);
      }
    })();
  }, [page, size, search, selectedStatus, reloadFlag]);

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
    setModal(null);
    setTimeout(() => {
      setModal({
        type,
        data: user,
        onConfirm: () => setReloadFlag((prev) => prev + 1),
        ...extra,
      });
    }, 0);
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
    const delayDebounce = setTimeout(() => {
      setSearchParams((prev) => {
        if (searchValue.trim() !== "") {
          prev.set("search", searchValue);
          prev.set("page", "1");
        } else {
          prev.delete("search");
          prev.set("page", "1");
        }
        return prev;
      });
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchValue]);

  return (
    <>
      <div className="flex flex-col">
        <TagPageCustom title="User Admin" />

        <div className="flex-1 pt-6">
          <CardCustom
            title="User Manager"
            className="col-span-8 flex flex-col h-full"
            actions={[
              ...(can(Permission.User_Create)
                ? [{ label: "Create User", onClick: () => openCreateModal() }]
                : []),
            ]}
          >
            <UserFilter
              searchValue={searchValue}
              onSearchChange={setSearchValue}
              selectedStatus={selectedStatus}
              onSelectStatus={handleSelectStatus}
              activeCount={96}
              blockCount={2}
            />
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
      <UserModals modal={modal} setModal={setModal} />
    </>
  );
}
