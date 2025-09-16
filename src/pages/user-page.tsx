import { useEffect, useState } from "react";
import TagPageCustom from "../components/common/tag-page";
import CardCustom from "../components/common/card-custom";
import UserTable from "../views/user/user-table";
import UserFilter from "../views/user/user-filter";
import {
  useCreateUser,
  useDeleteUser,
  useUsers,
  useUpdateUser,
  useBlockUser,
} from "../hooks/user/use-user";
import { usePagination } from "../hooks/pagination/use-pagination";
import { Permission } from "../constants/enum";
import { useCan } from "../hooks/auth/use-can";
import useDebounce from "../hooks/use-debounce";
import Pagination from "../components/common/pagination";
import { type TUserPayload, type TUser } from "../api/user-api";
import { InputCustom, ModalCustom } from "../components/common";
import FilterTabs from "../components/common/filter-tabs";
import { getAllRole, type TRole } from "../api/role-api";

const emptyUser: TUserPayload = {
  email: "",
  fullname: "",
  password: "",
  roleId: "",
  userId: "",
};

export default function UserPage() {
  const [total, setTotal] = useState(0);
  const [editingUser, setEditingUser] = useState<TUser | null>(null);
  const [newUser, setNewUser] = useState<TUserPayload>(emptyUser);
  const [roles, setRoles] = useState<TRole[]>([]);
  const [showForm, setShowForm] = useState(false);
  const createUser = useCreateUser();
  const updateUser = useUpdateUser();
  const deleteUser = useDeleteUser();
  const { blockUser, unblockUser } = useBlockUser();

  const { page, size, searchKey, keyword, handlePageChange, status } =
    usePagination(5, "search", 1);
  const [selectedStatus, setSelectedStatus] = useState<number>(
    status ? status : 1,
  );
  const [searchValue, setSearchValue] = useState(searchKey ? keyword : "");
  const { data, isLoading } = useUsers(page, size, searchValue.trim(), status);
  const { can } = useCan();
  const debouncedSearch = useDebounce(searchValue, 500);

  useEffect(() => {
    handlePageChange(1, size, debouncedSearch.trim(), selectedStatus);
  }, [debouncedSearch, size, selectedStatus]);

  useEffect(() => {
    const fetchRoles = async () => {
      const res = await getAllRole();
      setRoles(res.data.data);
    };
    fetchRoles();
  }, []);

  const openForm = (user?: TUser) => {
    if (user) {
      setEditingUser(user);
      setNewUser({
        email: user.email,
        fullname: user.fullname,
        password: user.password,
        roleId: user.role.id,
        userId: user.id,
      });
    } else {
      setEditingUser(null);
      setNewUser(emptyUser);
    }
    setShowForm(true);
  };

  const handleSaveUser = async () => {
    if (
      !editingUser &&
      (!newUser.email ||
        !newUser.fullname ||
        !newUser.password ||
        !newUser.roleId)
    ) {
      return;
    }

    const payload: TUserPayload = {
      email: newUser.email,
      fullname: newUser.fullname,
      roleId: newUser.roleId,
      ...(editingUser ? { userId: editingUser.id } : {}),
      ...(newUser.password?.trim() ? { password: newUser.password } : {}),
    };

    if (editingUser?.id) {
      updateUser.mutate({ payload }, { onSuccess: () => setShowForm(false) });
    } else {
      createUser.mutate(payload, {
        onSuccess: () => setShowForm(false),
      });
    }
  };

  const onDelete = (id: string) => {
    deleteUser.mutate(id);
  };

  const onBlock = (user: TUser) => {
    if (user.status === 1) {
      blockUser(user.id);
    } else {
      unblockUser(user.id);
    }
  };

  return (
    <>
      <div className="flex flex-col">
        <TagPageCustom title="Users" />

        <div className="flex-1 pt-6">
          <CardCustom
            title="Users Manager"
            className="col-span-8 flex flex-col h-full"
            actions={[
              ...(can(Permission.User_Create)
                ? [{ label: "Add A New User", onClick: () => openForm() }]
                : []),
            ]}
          >
            <UserFilter
              searchValue={searchValue}
              onSearchChange={setSearchValue}
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
            />
            {isLoading ? (
              <div>Loading...</div>
            ) : (
              <>
                <UserTable
                  users={data?.data.data ?? []}
                  page={page}
                  size={size}
                  total={total}
                  onBlock={onBlock}
                  onEdit={openForm}
                  onDelete={onDelete}
                />
                <Pagination
                  page={page}
                  total={data?.data.total ?? 0}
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
        title={editingUser ? "Edit User" : "Add A New User"}
        open={showForm}
        onClose={() => setShowForm(false)}
        size="xl"
        buttons={[
          {
            label: "Cancel",
            onClick: () => {
              setShowForm(false);
              setEditingUser(null);
            },
            variant: "outline",
            size: "sm",
          },
          {
            label: "Save",
            color: "green",
            onClick: () => handleSaveUser(),
            variant: "outline",
            size: "sm",
          },
        ]}
      >
        <div className="flex flex-col gap-6">
          <InputCustom
            type="text"
            label="Fullname"
            value={newUser.fullname}
            onChange={(e) =>
              setNewUser({ ...newUser, fullname: e.target.value })
            }
          />
          <InputCustom
            type="email"
            label="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
          />

          <InputCustom
            type="text"
            label="Password"
            value={newUser.password}
            onChange={(e) =>
              setNewUser({ ...newUser, password: e.target.value })
            }
          />

          <FilterTabs
            tabs={roles.map((tab: TRole) => ({
              label: tab.name,
              value: tab.id,
            }))}
            selectedTab={newUser.roleId ? newUser.roleId : ""}
            onSelect={(value: string) =>
              setNewUser({ ...newUser, roleId: value })
            }
          />
        </div>
      </ModalCustom>
    </>
  );
}
