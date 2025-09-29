import { ButtonCustom, ModalCustom } from "../../components/common";
import ToggleCustom from "../../components/common/toggle-custom";
import { Permission, Role } from "../../constants/enum";
import Icons from "../../constants/icons";
import USER_STATUS from "../../constants/user-status";
import { useCan } from "../../hooks/auth/use-can";
import type { TUser } from "../../api/user-api";
import { useState } from "react";

type TUserTableProps = {
  users: TUser[];
  onEdit: (user: TUser) => void;
  onBlock: (user: TUser) => void;
  onDelete: (id: string) => void;
};

export default function UserTable({
  users,
  onBlock,
  onEdit,
  onDelete,
}: TUserTableProps) {
  const { can } = useCan();

  const [modalProps, setModalProps] = useState<{
    open: boolean;
    title: string;
    description: string;
    onConfirm: () => void;
    confirmLabel?: string;
    confirmColor?: string;
  }>({ open: false, title: "", description: "", onConfirm: () => {} });

  const handleDeleteClick = (user: TUser) => {
    setModalProps({
      open: true,
      title: `Remove User: "${user.fullname}"?`,
      description: `Are you sure you want to permanently delete this user "${user.fullname}"? Deleting a user may cause errors such as missing ownership of classes, broken references in messages, or lost historical records. This action cannot be undone.`,
      onConfirm: () => {
        onDelete(user.id);
        setModalProps((prev) => ({ ...prev, open: false }));
      },
      confirmLabel: "Delete",
      confirmColor: "red",
    });
  };

  const handleBlockClick = (user: TUser) => {
    const isActive = user.status === USER_STATUS.ACTIVE;
    setModalProps({
      open: true,
      title: isActive
        ? `Block ${user.fullname}?`
        : `Activate ${user.fullname}?`,
      description: isActive
        ? `Do you want to block this user ${user.fullname}?`
        : `Do you want to activate this user ${user.fullname}?`,
      onConfirm: () => {
        onBlock(user);
        setModalProps((prev) => ({ ...prev, open: false }));
      },
      confirmLabel: isActive ? "Block" : "Activate",
      confirmColor: isActive ? "yellow" : "green",
    });
  };

  return (
    <>
      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-sm border-collapse">
          <thead className="bg-gray-100 sticky top-0">
            <tr>
              <th className="text-left p-2">Fullname</th>
              <th className="text-left p-2">Email</th>
              <th className="text-left p-2">Role</th>
              <th className="text-center p-2">Status</th>
              <th className="text-center p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr
                key={index}
                className={`border-b border-gray-200 hover:bg-gray-50 ${user.status != USER_STATUS.ACTIVE ? "text-gray-400" : ""}`}
              >
                <td className="p-2">{user.fullname}</td>
                <td className="p-2">{user.email}</td>
                <td className="p-2">{user.role.name}</td>
                <td className="p-2 text-center">
                  <ToggleCustom
                    enabled={user.status == USER_STATUS.ACTIVE ? true : false}
                    onToggle={() => handleBlockClick(user)}
                  />
                </td>
                <td className="p-2 text-center space-x-2">
                  {can(Permission.User_Update) && (
                    <ButtonCustom
                      variant="icon"
                      color="yellow"
                      size="sm"
                      icon={<Icons.EditIcon />}
                      onClick={() => onEdit(user)}
                      disabled={user.role.name === Role.SuperAdmin}
                    />
                  )}
                  {can(Permission.User_Delete) && (
                    <ButtonCustom
                      variant="icon"
                      color="red"
                      size="sm"
                      icon={<Icons.DeleteIcon />}
                      onClick={() => handleDeleteClick(user)}
                      disabled={user.role.name === Role.SuperAdmin}
                    />
                  )}
                  {!can(Permission.User_Update) &&
                    !can(Permission.User_Delete) && (
                      <span className="text-gray-400 italic">No actions</span>
                    )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <ModalCustom
          title={modalProps.title}
          description={modalProps.description}
          open={modalProps.open}
          onClose={() =>
            setModalProps((prev) => ({
              ...prev,
              open: false,
            }))
          }
          buttons={[
            {
              label: "Cancel",
              variant: "outline",
              onClick: () =>
                setModalProps((prev) => ({
                  ...prev,
                  open: false,
                })),
              size: "sm",
            },
            {
              label: modalProps.confirmLabel ?? "OK",
              variant: "outline",
              onClick: modalProps.onConfirm,
              color: "red",
              size: "sm",
            },
          ]}
        />
      </div>
    </>
  );
}
