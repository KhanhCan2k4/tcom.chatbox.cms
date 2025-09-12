import moment from "moment";
import { useEffect, useState } from "react";
import FilterTabs from "../../components/common/filter-tabs";
import type { CreateUserDto, User } from "../../models/user";
import PasswordInput from "../../components/common/password-input";

import { getAllRole } from "../../api/role-api";
import type { Role } from "../../models/role";

type TEditModalProps = {
  userData?: User;
  handleUpdate?: (updatedUser: CreateUserDto) => void;
  isView?: boolean;
};
export default function EditContainer({
  userData,
  handleUpdate,
  isView = false,
}: TEditModalProps) {
  const [user, setUser] = useState<CreateUserDto>({
    email: userData?.email || "",
    password: "",
    fullname: userData?.fullname || "",
    roleId: userData?.role.id || "",
    ...(userData?.id ? { userId: userData.id } : {}),
    ...(userData?.status ? { status: userData?.status } : {}),
  });
  const [roles, setRoles] = useState<Role[]>([]);

  const createdAt = moment(userData?.createdAt).format("DD/MM/YYYY");
  const updatedAt = moment(userData?.updatedAt).format("DD/MM/YYYY");

  const handleChangeUser = (field: keyof User, value: string) => {
    setUser((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSelectRole = (newSelected: string[]) => {
    console.log("Click");

    const latest = newSelected[newSelected.length - 1];
    setUser((prev) => ({ ...prev, roleId: latest || "" }));
  };

  const fetchRoles = async () => {
    try {
      const res = await getAllRole();
      setRoles(res.roles);
    } catch (err) {
      console.error("Lỗi khi fetch roles:", err);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  useEffect(() => {
    console.log("User", user);

    if (!isView && handleUpdate) {
      handleUpdate(user);
    }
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
            readOnly={isView}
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
            readOnly={isView}
            className="border border-gray-200 rounded-md py-2 px-3"
          />
        </div>
      </div>

      {!isView && (
        <div className="my-4">
          <div className="flex flex-col">
            <PasswordInput
              label="Password"
              value={user.password}
              onChange={(value) => handleChangeUser("password", value)}
            />
          </div>
        </div>
      )}

      <div className="my-4">
        <FilterTabs
          label="Role"
          tabs={roles.map((r) => ({ label: r.name, value: r.id }))}
          selectedTabs={[user.roleId]}
          onSelectTab={handleSelectRole}
          isDisabled={isView}
        />
      </div>

      {isView && (
        <div className="my-4 grid grid-cols-2 gap-4">
          <div className="flex flex-col">
            <div className="font-semibold mb-2">Created at</div>
            <input
              type="text"
              value={createdAt}
              readOnly
              className="border border-gray-200 rounded-md py-2 px-3"
            />
          </div>
          <div className="flex flex-col">
            <div className="font-semibold mb-2">Updated at</div>
            <input
              type="text"
              value={updatedAt}
              readOnly
              className="border border-gray-200 rounded-md py-2 px-3"
            />
          </div>
        </div>
      )}
    </>
  );
}
