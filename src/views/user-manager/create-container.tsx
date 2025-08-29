import { useEffect, useState } from "react";
import FilterTabs from "../../components/common/filter-tabs";
import { ROLES } from "../../constants/user-constants";
import type { User } from "../../models/user";
import PasswordInput from "../../components/common/password-input";

type TCreateContainerProps = {
  handleCreate: (newUser: User) => void;
};

export default function CreateContainer({
  handleCreate,
}: TCreateContainerProps) {
  if (!open) return null;

  const [user, setUser] = useState<User>({
    id: "",
    fullname: "",
    email: "",
    password: "",
    role: { id: "", name: "", status: 1 },
    status: 1,
  });

  const handleChangeUser = (field: keyof User, value: string) => {
    setUser((prev) => ({
      ...prev,
      [field]: value,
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
    handleCreate(user);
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
            onChange={(e) => handleChangeUser("fullname", e.target.value)}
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
            onChange={(e) => handleChangeUser("email", e.target.value)}
            className="border border-gray-200 rounded-md py-2 px-3"
          />
        </div>
      </div>

      <div className="my-4">
        <div className="flex flex-col">
          <PasswordInput
            label="Password"
            value={user.password}
            onChange={(value) => handleChangeUser("password", value)}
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
