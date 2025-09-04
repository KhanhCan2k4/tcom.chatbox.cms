import { ButtonCustom } from "../../components/common";
import ToggleCustom from "../../components/common/toggle-custom";
import Icons from "../../constants/icons";
import USER_STATUS from "../../constants/user-status";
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
}: TUserTableProps) {
  return (
    <>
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
                    enabled={user.status == USER_STATUS.ACTIVE ? true : false}
                    onToggle={() => onBlock(user)}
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
                    onClick={() => onEdit(user)}
                  />
                  <ButtonCustom
                    variant="icon"
                    color="red"
                    size="sm"
                    icon={<Icons.DeleteIcon />}
                    onClick={() => onDelete(user)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-3 text-sm text-gray-500 dark:text-gray-400">
        <span>
          Show {(page - 1) * size + 1} – {Math.min(page * size, total)} /{" "}
          {total}
        </span>
        <div className="space-x-2">
          <ButtonCustom
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            label="Prev"
            variant="outline"
            size="sm"
          />
          <ButtonCustom
            disabled={page * size >= total}
            onClick={() => onPageChange(page + 1)}
            label="Next"
            variant="outline"
            size="sm"
          />
        </div>
      </div>
    </>
  );
}
