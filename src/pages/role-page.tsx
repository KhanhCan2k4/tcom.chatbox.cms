import { useEffect, useState } from "react";
import {
  CardCustom,
  ModalCustom,
  TagPageCustom,
  InputCustom,
  PaginationCustom,
} from "../components/common";
import RoleTable from "../views/role/role-table";
import { usePagination } from "../hooks/pagination/use-pagination";
import {
  type TRole,
  type TPermission,
  type TRolePayload,
} from "../api/role-api";
import {
  useCreateRole,
  useDeleteRole,
  useRoles,
  useUpdateRole,
} from "../hooks/role/use-role";
import {
  usePermissions,
  usePermissionsByRole,
} from "../hooks/permission/use-permission";
import PermissionTable from "../views/permission/permission-table";

const emptyRole: TRolePayload = {
  name: "",
  code: "",
  permissions: [],
};

export default function RolesPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingRole, setEditingRole] = useState<TRole | null>(null);
  const [newRole, setNewRole] = useState<TRolePayload>(emptyRole);
  const { page, size, handlePageChange } = usePagination(5);

  const { data, isLoading } = useRoles(page, size);
  const createRole = useCreateRole();
  const updateRole = useUpdateRole();
  const deleteRole = useDeleteRole();

  const { data: permData } = usePermissions();
  const permissions: Record<string, TPermission[]> = permData?.data ?? {};
  const { data: rolePermsData } = usePermissionsByRole(editingRole?.id ?? "");

  const openForm = (role?: TRole) => {
    if (role) {
      setEditingRole(role);
      setNewRole({
        name: role.name,
        code: role.code,
        permissions: [],
      });
    } else {
      setEditingRole(null);
      setNewRole(emptyRole);
    }
    setShowForm(true);
  };

  useEffect(() => {
    if (rolePermsData && editingRole) {
      setNewRole((prev) => ({
        ...prev,
        permissions: rolePermsData.data.map((p: TPermission) => p.id),
      }));
    }
  }, [rolePermsData, editingRole]);

  const generateRoleCode = (name: string) =>
    name
      .trim()
      .toUpperCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, "_");

  const saveRole = async () => {
    if (!newRole.name.trim()) return;
    const payload: TRolePayload = {
      name: newRole.name,
      code: generateRoleCode(newRole.name),
      permissions: newRole.permissions,
    };

    if (editingRole) {
      updateRole.mutate(
        { id: editingRole.id, payload },
        { onSuccess: () => setShowForm(false) },
      );
      setEditingRole(null);
    } else {
      createRole.mutate(payload, { onSuccess: () => setShowForm(false) });
    }
  };

  const handleDeleteRole = (id: string) => {
    deleteRole.mutate(id);
  };

  return (
    <div className="flex flex-col gap-6">
      <TagPageCustom title="Roles" />
      <CardCustom
        title="Roles Manager"
        actions={[{ label: "Add New Role", onClick: () => openForm() }]}
      >
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <>
            <RoleTable
              roles={data?.roles ?? []}
              onEdit={openForm}
              onDelete={handleDeleteRole}
            />
            <PaginationCustom
              page={page}
              size={size}
              total={data?.total ?? 0}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </CardCustom>

      <ModalCustom
        title={editingRole ? "Edit Role" : "Add New Role"}
        open={showForm}
        onClose={() => setShowForm(false)}
        size="xl"
        buttons={[
          {
            label: "Cancel",
            onClick: () => {
              setShowForm(false);
              setEditingRole(null);
            },
            variant: "outline",
            size: "sm",
          },
          {
            label: "Save",
            color: "green",
            onClick: () => saveRole(),
            variant: "outline",
            size: "sm",
          },
        ]}
      >
        <div className="flex flex-col gap-6">
          <InputCustom
            type="text"
            label="Role name"
            value={newRole.name}
            onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
          />
          <PermissionTable
            permissions={permissions}
            newRole={newRole}
            setNewRole={setNewRole}
          />
        </div>
      </ModalCustom>
    </div>
  );
}
