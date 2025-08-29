import { useEffect, useMemo, useState } from "react";
import TagPageCustom from "../components/common/tag-page";
import CardCustom from "../components/common/card-custom";
import type { User } from "../models/user";
import getUsers from "../api/user-api";
import LIMIT from "../constants/limit";
import USER_STATUS from "../constants/user-status";
import { useSearchParams } from "react-router-dom";
import type { IModalContent } from "../constants/interfaces";
import UserTable from "../views/user-manager/user-tablde";
import UserFilter from "../views/user-manager/user-filter";
import UserModals from "../views/user-manager/user-modals";

export default function UserPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [user, setUser] = useState<User>();
  const [total, setTotal] = useState(0);
  const [showModalBlock, setShowModalBlock] = useState<IModalContent>();
  const [showModalDelete, setShowModalDelete] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>("");
  const [searchValue, setSearchValue] = useState("");

  // Lấy query param từ URL
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;
  const size = Number(searchParams.get("size")) || LIMIT.USER;
  const search = searchParams.get("search") || "";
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
        const res = await getUsers({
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

  const handlePageChange = (newPage: number) => {
    setSearchParams({ page: String(newPage), limit: String(size) });
  };

  const openBlockModal = (user: User) => {
    setUser(user);

    if (user.status == USER_STATUS.ACTIVE) {
      setShowModalBlock({
        title: `Block ${user.fullname}?`,
        description: `Do you want to block this user ${user.fullname}?`,
        status: true,
      });
    } else {
      setShowModalBlock({
        title: `Active ${user.fullname}?`,
        description: `Do you want to active this user ${user.fullname}?`,
        status: true,
      });
    }
  };

  const openEditModal = (user: User) => {
    setUser(user);
    setEditModal(true);
  };

  const openModalDelete = (user: User) => {
    setUser(user);
    setShowModalDelete(true);
  };

  const confirmBlock = () => {
    if (deleteId !== null) {
    }
    alert("Update status field");
    setShowModalBlock(undefined);
  };

  const confirmDelete = () => {
    if (deleteId !== null) {
    }
    setShowModalDelete(false);
    setDeleteId(null);
  };

  // Handle edit user
  const handleUpdateUser = () => {
    console.log("Update user", user);

    setEditModal(false);
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setSearchParams((prev) => {
        prev.set("search", searchValue);
        prev.set("page", "1");
        return prev;
      });
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchValue, setSearchParams]);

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
              actions={[{ label: "Create User" }, { label: "Export CSV" }]}
            >
              <UserTable
                users={users}
                page={page}
                size={size}
                total={total}
                onPageChange={handlePageChange}
                onBlock={openBlockModal}
                onEdit={openEditModal}
                onDelete={openModalDelete}
              />
            </CardCustom>
          </div>
        </div>
      </div>
      <UserModals
        user={user}
        editModal={editModal}
        setEditModal={setEditModal}
        handleUpdateUser={handleUpdateUser}
        showModalBlock={showModalBlock}
        setShowModalBlock={setShowModalBlock}
        confirmBlock={confirmBlock}
        showModalDelete={showModalDelete}
        setShowModalDelete={setShowModalDelete}
        confirmDelete={confirmDelete}
      />
    </>
  );
}
