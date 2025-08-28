import { useEffect, useMemo, useState } from "react";
import TagPageCustom from "../components/common/tag-page";
import CardCustom from "../components/common/card-custom";
import ButtonCustom from "../components/common/button-custom";
import FilterTabs from "../components/common/filter-tabs";
import type { User } from "../models/user";
import getUsers from "../api/user-api";
import LIMIT from "../constants/limit";
import USER_STATUS from "../constants/user-status";
import { useSearchParams } from "react-router-dom";
import Icons from "../constants/icons";
import { ModalCustom } from "../components/common";
import { ROLES, STATUS } from "../constants/user-constants";
import ToggleCustom from "../components/common/toggle-custom";
import EditModal from "../views/user-manager/edit-modal";
import type { IModalContent } from "../constants/interfaces";

export default function UserPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [user, setUser] = useState<User>();
  const [total, setTotal] = useState(0);
  const [showModalBlock, setShowModalBlock] = useState<IModalContent>();
  const [showModalDelete, setShowModalDelete] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>("");
  const [userName, setUserName] = useState<string | null>("");
  const [statuses, setStatuses] = useState<{ [userId: string]: boolean }>({
    "1": true,
    "0": false,
  });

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

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchParams((prev) => {
      prev.set("search", e.target.value);
      prev.set("page", "1");
      return prev;
    });
  };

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
        title: `Block ${userName}?`,
        description: `Do you want to block this user ${userName}?`,
        status: true,
      });
    } else {
      setShowModalBlock({
        title: `Active ${userName}?`,
        description: `Do you want to active this user ${userName}?`,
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
              <div className="">
                <input
                  value={search}
                  onChange={handleSearch}
                  type="text"
                  placeholder="Search by name or email"
                  className="border border-gray-200 dark:border-gray-600  rounded-md p-2 w-full"
                />
              </div>
              <div className="mt-3">
                <FilterTabs
                  label="Role"
                  tabs={ROLES}
                  selectedTabs={selectedRoles}
                  onSelectTab={handleSelectRoles}
                  multi={true}
                />
              </div>
              <div className="mt-3">
                <FilterTabs
                  label="Status"
                  tabs={STATUS}
                  selectedTabs={selectedStatus}
                  onSelectTab={handleSelectStatus}
                  multi={true}
                />
              </div>
              <div className="mt-6">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="text-blue-600 col-span-1 border border-gray-200 dark:border-gray-600  rounded flex justify-between my-auto py-3 px-2">
                    <span className="font-bold">Active</span>
                    <div className="text-center font-semibold">96</div>
                  </div>

                  <div className="text-red-500 col-span-1 border border-gray-200 dark:border-gray-600  rounded flex justify-between my-auto py-3 px-2">
                    <span className="font-bold">Block</span>
                    <div className="text-center font-semibold">2</div>
                  </div>
                </div>
              </div>
            </CardCustom>

            <CardCustom
              title="User Manager"
              className="col-span-8 flex flex-col h-full"
              actions={[{ label: "Create User" }, { label: "Export CSV" }]}
            >
              <div className="flex-1 overflow-y-auto">
                <table className="w-full text-sm border-collapse">
                  <thead className="bg-gray-100 dark:bg-gray-800 sticky top-0">
                    <tr>
                      <th className="text-left p-2">Fullname</th>
                      <th className="text-centerp-2">Email</th>
                      <th className="text-center p-2">Role</th>
                      <th className="text-center p-2">Status</th>
                      <th className="text-center p-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user, i) => (
                      <tr
                        key={i}
                        className={`border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 ${user.status != USER_STATUS.ACTIVE ? "text-gray-400" : ""}`}
                      >
                        <td className="p-2">{user.fullname}</td>
                        <td className="p-2">{user.email}</td>
                        <td className="p-2 text-center">{user.role.name}</td>
                        <td className="p-2 text-center">
                          <ToggleCustom
                            enabled={!!statuses[user.status]}
                            onToggle={() => openBlockModal(user)}
                          />
                        </td>
                        <td className="p-2 text-center space-x-2">
                          <ButtonCustom
                            variant="icon"
                            color="blue"
                            size="sm"
                            icon={<Icons.ViewIcon />}
                          />
                          <ButtonCustom
                            variant="icon"
                            color="gray"
                            size="sm"
                            icon={<Icons.EditIcon />}
                            onClick={() => openEditModal(user)}
                          />
                          <ButtonCustom
                            variant="icon"
                            color="red"
                            size="sm"
                            icon={<Icons.DeleteIcon />}
                            onClick={() => openModalDelete(user)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-between items-center mt-3 text-sm text-gray-500 dark:text-gray-400">
                <span>
                  Show {(page - 1) * size + 1} – {Math.min(page * size, total)}{" "}
                  / {total}
                </span>
                <div className="space-x-2">
                  <ButtonCustom
                    disabled={page <= 1}
                    onClick={() => handlePageChange(page - 1)}
                    label="Prev"
                    variant="outline"
                    size="sm"
                  />
                  <ButtonCustom
                    disabled={page * size >= total}
                    onClick={() => handlePageChange(page + 1)}
                    label="Next"
                    variant="outline"
                    size="sm"
                  />
                </div>
              </div>
            </CardCustom>
          </div>
        </div>
      </div>
      {user && (
        <EditModal
          title="Edit User"
          open={editModal}
          onClose={() => setEditModal(false)}
          user={user}
          onSave={(updatedUser) => {
            console.log("Updated user:", updatedUser);
          }}
          buttons={[
            {
              label: "Cancel",
              variant: "outline",
              color: "red",
              onClick: () => setEditModal(false),
              size: "sm",
            },
            {
              label: "Save",
              variant: "outline",
              color: "blue",
              size: "sm",
              disabled: true,
            },
          ]}
        />
      )}
      {showModalBlock && (
        <ModalCustom
          title={showModalBlock.title}
          description={showModalBlock.description}
          open={showModalBlock.status}
          onClose={() => setShowModalBlock(undefined)}
          buttons={[
            {
              label: "Cancel",
              variant: "outline",
              onClick: () => setShowModalBlock(undefined),
              size: "sm",
            },
            {
              label: "OK",
              variant: "outline",
              onClick: () => {
                confirmBlock();
              },
              color: "red",
              size: "sm",
            },
          ]}
        />
      )}

      {showModalDelete && (
        <ModalCustom
          title={`Delete ${user?.fullname}?`}
          description={`Do you want to Delete this user ${user?.fullname}?`}
          open={showModalDelete}
          onClose={() => setShowModalDelete(false)}
          buttons={[
            {
              label: "Cancel",
              variant: "outline",
              onClick: () => setShowModalDelete(false),
              size: "sm",
            },
            {
              label: "OK",
              variant: "outline",
              onClick: () => {
                confirmDelete();
              },
              color: "red",
              size: "sm",
            },
          ]}
        />
      )}
    </>
  );
}
