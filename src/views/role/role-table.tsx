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
          <tr className="bg-gray-100">
            <th className="p-2 w-1/5 text-start">Role</th>
            <th className="p-2 w-1/6 text-start">Code</th>
            <th className="py-2 px-14 w-1/5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {roles.map((role) => {
            const checkRole =
              role.name === Role.SuperAdmin || role.name === Role.User;
            return (
              <tr
                key={role.id}
                className="border-b border-gray-200 hover:bg-gray-50"
              >
                <td className="p-2">{role.name}</td>
                <td className="p-2 font-bold">{role.code}</td>
                <td className="py-2 space-x-2 px-11 text-right">
                  {can(Permission.Role_Update) && (
                    <ButtonCustom
                      variant="icon"
                      size="sm"
                      color="yellow"
                      onClick={() => onEdit(role)}
                      icon={<Icons.EditIcon />}
                      disabled={checkRole}
                    />
                  )}
                  {can(Permission.Role_Delete) && (
                    <ButtonCustom
                      size="sm"
                      onClick={() => handleDeleteClick(role.id, role.name)}
                      variant="icon"
                      color="red"
                      icon={<Icons.DeleteIcon />}
                      disabled={checkRole}
                    />
                  )}
                  {!can(Permission.Role_Update) &&
                    !can(Permission.Role_Delete) && (
                      <span className="text-gray-400 italic">No actions</span>
                    )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <ModalCustom
        title={`Revoke Role: "${deleteName}"?`}
        description={`Are you sure you want to remove the role "${deleteName}"? Deleting a role may cause errors such as unassigned permissions, users losing access rights, or system operations failing due to missing role definitions. This action cannot be undone.`}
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
