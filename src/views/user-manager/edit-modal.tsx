import { useState } from "react";
import { ButtonCustom } from "../../components/common";
import FilterTabs from "../../components/common/filter-tabs";
import { ROLES } from "../../constants/user-constants";
import Icons from "../../constants/icons";
import type { TButton } from "../../constants/types";
import type { User } from "../../models/user";

type IEditModalProps = {
  title: string;
  open: boolean;
  onClose: () => void;
  user: User;
  onSave: (updatedUser: User) => void;
  buttons?: TButton[];
};
export default function EditModal({
  title,
  open,
  onClose,
  user,
  onSave,
  buttons = [],
}: IEditModalProps) {
  if (!open) return null;

  const [fullname, setFullname] = useState(user.fullname);
  const [email, setEmail] = useState(user.email);
  const [selectedRole, setSelectedRole] = useState<string[]>([user.role.name]);

  const handleSelectRole = (newSelected: string[]) => {
    setSelectedRole(newSelected);
  };

  const handleSave = () => {
    const updatedUser: User = {
      ...user,
      fullname,
      email,
      role: {
        id: selectedRole[0] || user.role.id,
        name: selectedRole[0] || user.role.name,
        status: user.role.status,
      },
    };
    onSave(updatedUser);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white dark:bg-neutral-800 dark:text-white  rounded-xl shadow-lg w-[50%] p-4">
        <div className="flex justify-between">
          <h2 className="text-xl font-boldtext-xl font-semibold dark:text-gray-200 text-gray-900">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            <Icons.IoClose size={20} />
          </button>
        </div>

        <div className="my-4">
          <div className="flex flex-col">
            <label className="mb-2 font-medium" htmlFor="">
              Fullname
            </label>
            <input
              type="text"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              placeholder="Enter fullname"
              className="border border-gray-200 rounded-md py-2 px-3"
            />
          </div>
        </div>

        <div className="my-4">
          <div className="flex flex-col">
            <label className="mb-2 font-medium" htmlFor="">
              Email
            </label>
            <input
              type="text"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-200 rounded-md py-2 px-3"
            />
          </div>
        </div>

        <div className="my-4">
          <FilterTabs
            label="Role"
            tabs={ROLES}
            selectedTabs={selectedRole}
            onSelectTab={handleSelectRole}
          />
        </div>

        <div className="flex justify-end gap-2">
          {buttons.map((btn, index) => (
            <ButtonCustom
              key={index}
              variant={"outline"}
              onClick={btn.label === "Save" ? handleSave : btn.onClick}
              label={btn.label}
              color={btn.color}
              size={btn.size}
              disabled={btn.disabled}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
