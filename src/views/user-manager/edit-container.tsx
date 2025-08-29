import { useEffect, useState } from "react";
import FilterTabs from "../../components/common/filter-tabs";
import { ROLES } from "../../constants/user-constants";
import type { User } from "../../models/user";

type TEditModalProps = {
  userData: User;
  handleUpdate: (updatedUser: User) => void;
};
export default function EditContainer({
  userData,
  handleUpdate,
}: TEditModalProps) {
  if (!open) return null;
  const [user, setUser] = useState<User>(userData);

  const handleChangeFullname = (value: string) => {
    setUser((prev) => ({
      ...prev,
      fullname: value,
    }));
  };

  const handleChangeEmail = (value: string) => {
    setUser((prev) => ({
      ...prev,
      email: value,
    }));
  };

  const handleSelectRole = (newSelected: string[]) => {
    setUser((prev) => ({
      ...prev,
      role: {
        ...prev.role,
        id: newSelected[0] || prev.role.id,
        name: newSelected[0] || prev.role.name,
      },
    }));
  };

  useEffect(() => {
    handleUpdate(user);
  }, [user]);

  return (
    <>
      <div className="my-4">
        <div className="flex flex-col">
          <label className="mb-2 font-medium" htmlFor="fullname">
            Fullname
          </label>
          <input
            id="fullname"
            type="text"
            value={user.fullname}
            onChange={(e) => handleChangeFullname(e.target.value)}
            placeholder="Enter fullname"
            className="border border-gray-200 rounded-md py-2 px-3"
          />
        </div>
      </div>

      <div className="my-4">
        <div className="flex flex-col">
          <label className="mb-2 font-medium" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="text"
            placeholder="Enter email"
            value={user.email}
            onChange={(e) => handleChangeEmail(e.target.value)}
            className="border border-gray-200 rounded-md py-2 px-3"
          />
        </div>
      </div>

      <div className="my-4">
        <FilterTabs
          label="Role"
          tabs={ROLES}
          selectedTabs={[user.role.name]}
          onSelectTab={handleSelectRole}
        />
      </div>
    </>
  );
}
