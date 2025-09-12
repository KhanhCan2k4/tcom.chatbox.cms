import { useEffect, useState } from "react";
import { ButtonCustom } from "../../components/common";
import Pagination from "../../components/common/pagination";
import ToggleCustom from "../../components/common/toggle-custom";
import { Permission, Role } from "../../constants/enum";
import Icons from "../../constants/icons";
import USER_STATUS from "../../constants/user-status";
import { useCan } from "../../hooks/auth/use-can";
import type { User } from "../../models/user";

type TUserTableProps = {
  users: User[];
  page: number;
  size: number;
  total: number;
  onPageChange: (newPage: number) => void;
  onBlock: (user: User) => void;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  onView: (user: User) => void;
};

export default function UserTable({
  users,
  page,
  size,
  total,
  onPageChange,
  onBlock,
  onEdit,
  onDelete,
  onView,
}: TUserTableProps) {
  const { can } = useCan();

  return (
    <>
      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-sm border-collapse">
          <thead className="bg-gray-100 dark:bg-gray-800 sticky top-0">
            <tr>
              <th className="text-left p-2">Fullname</th>
              <th className="text-center p-2">Email</th>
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
                    enabled={user.status == USER_STATUS.ACTIVE ? true : false}
                    onToggle={() => onBlock(user)}
                  />
                </td>
                <td className="p-2 text-center space-x-2">
                  {can(Permission.User_Get) && (
                    <ButtonCustom
                      variant="icon"
                      color="blue"
                      size="sm"
                      icon={<Icons.ViewIcon />}
                      onClick={() => onView(user)}
                    />
                  )}
                  {can(Permission.User_Update) && (
                    <ButtonCustom
                      variant="icon"
                      color="yellow"
                      size="sm"
                      icon={<Icons.EditIcon />}
                      onClick={() => onEdit(user)}
                      // disabled={user.role.name === Role.SuperAdmin}
                    />
                  )}
                  {can(Permission.User_Delete) && (
                    <ButtonCustom
                      variant="icon"
                      color="red"
                      size="sm"
                      icon={<Icons.DeleteIcon />}
                      onClick={() => onDelete(user)}
                      // disabled={user.role.name === Role.SuperAdmin}
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        page={page}
        total={total}
        size={size}
        onPageChange={onPageChange}
      />
    </>
  );
}
