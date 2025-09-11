import { useState } from "react";
import type { TRole } from "../../api/role-api";
import { ButtonCustom, ModalCustom } from "../../components/common";
import Icons from "../../constants/icons";
import { Permission, Role } from "../../constants/enum";
import { useCan } from "../../hooks/auth/use-can";

type RoleTableProps = {
  roles: TRole[];
  onEdit: (role: TRole) => void;
  onDelete: (id: string) => void;
};

export default function RoleTable({ roles, onEdit, onDelete }: RoleTableProps) {
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteName, setDeleteName] = useState<string>("");
  const { can } = useCan();
  const handleDeleteClick = (id: string, name: string) => {
    setDeleteId(id);
    setDeleteName(name);
    setShowModal(true);
  };

  const confirmDelete = () => {
    if (deleteId) {
      onDelete(deleteId);
      setDeleteId(null);
      setDeleteName("");
      setShowModal(false);
    }
  };

  return (
    <>
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-gray-100 dark:bg-gray-700 text-center">
            <th className="p-2 w-1/5">Role</th>
            <th className="p-2 w-1/6">Code</th>
            <th className="p-2 w-1/5">Actions</th>
          </tr>
        </thead>
        <tbody>
          {roles.map((role) => {
            const isSuperAdmin = role.name === Role.SuperAdmin;
            return (
              <tr
                key={role.id}
                className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/20"
              >
                <td className="p-2 text-center">{role.name}</td>
                <td className="p-2 text-center font-bold">{role.code}</td>
                <td className="p-2 text-center space-x-2">
                  {can(Permission.Role_Update) && (
                    <ButtonCustom
                      variant="icon"
                      size="sm"
                      color="yellow"
                      onClick={() => onEdit(role)}
                      icon={<Icons.EditIcon />}
                      disabled={isSuperAdmin}
                    />
                  )}
                  {can(Permission.Role_Delete) && (
                    <ButtonCustom
                      size="sm"
                      onClick={() => handleDeleteClick(role.id, role.name)}
                      variant="icon"
                      color="red"
                      icon={<Icons.DeleteIcon />}
                      disabled={isSuperAdmin}
                    />
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <ModalCustom
        title={`Delete role "${deleteName}"?`}
        description={`Are you sure you want to delete the role "${deleteName}"?`}
        open={showModal}
        onClose={() => setShowModal(false)}
        buttons={[
          {
            label: "Cancel",
            variant: "outline",
            onClick: () => setShowModal(false),
            size: "sm",
          },
          {
            label: "OK",
            variant: "outline",
            onClick: confirmDelete,
            color: "red",
            size: "sm",
          },
        ]}
      />
    </>
  );
}
