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
  const [deleteId, setDeleteId] = useState<string | null>("");
  const [searchValue, setSearchValue] = useState("");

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
  }, [page, size, search, selectedRoles, selectedStatus]);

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
      newSelected.forEach((s) => prev.append("status", s));
      prev.set("page", "1");
      return prev;
    });
  };

  const openCreateModal = () =>
    setModal({
      type: MODAL_TYPES.CREATE,
      onConfirm: (newUser) => handleCreatUser(newUser),
    });
  const openEditModal = (user: User) =>
    setModal({
      type: MODAL_TYPES.EDIT,
      data: user,
      onConfirm: (updatedUser) => handleUpdateUser(updatedUser),
    });
  const openDeleteModal = (user: User) =>
    setModal({
      type: MODAL_TYPES.DELETE,
      data: user,
      onConfirm: confirmDelete,
    });
  const openBlockModal = (user: User) => {
    setModal({
      type: MODAL_TYPES.BLOCK,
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
      data: user,
      onConfirm: confirmBlock,
    });
  };

  const confirmBlock = () => {
    alert("Update status field");
  };

  const confirmDelete = () => {
    if (deleteId !== null) {
    }
    setDeleteId(null);
  };

  // Handle edit user
  const handleUpdateUser = (updatedUser?: User) => {
    console.log("Update user", updatedUser);
  };

  const handleCreatUser = async (newUser?: User) => {
    if (newUser) {
      const res = await UserApi.createUser(newUser);
      console.log("Create user", newUser);
      console.log("Tạo user: ", res);
    }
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
