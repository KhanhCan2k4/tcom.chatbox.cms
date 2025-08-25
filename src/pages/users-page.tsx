import { useEffect, useState } from "react";
import TagPageCustom from "../components/common/tag-page";
import CardCustom from "../components/common/card-custom";
import ButtonCustom from "../components/common/button-custom";
import FilterTabs from "../components/common/filter-tabs";
import StatusBadgeCustom from "../components/common/status-badge-custom";

type User = {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "Active" | "Block";
  lastActive?: string;
  created: string;
};

const roles = ["All", "Admin", "Editor", "Viewer"];
const status = ["All", "Active", "Invated"];

const users: User[] = [
  {
    id: 1,
    name: "Huy Nguyen",
    email: "huy@example.com",
    role: "Admin",
    status: "Active",
    lastActive: "2025-08-21 11:40",
    created: "2024-11-02",
  },
  {
    id: 2,
    name: "Lan Pham",
    email: "lan@example.com",
    role: "Editor",
    status: "Active",
    lastActive: "2025-08-21 09:05",
    created: "2025-01-15",
  },
  {
    id: 3,
    name: "Minh Tran",
    email: "minh@example.com",
    role: "Viewer",
    status: "Active",
    created: "2025-08-18",
  },
  {
    id: 4,
    name: "Quang Le",
    email: "quang@example.com",
    role: "Editor",
    status: "Active",
    lastActive: "2025-08-20 17:18",
    created: "2024-04-12",
  },
  {
    id: 5,
    name: "Tuan Anh",
    email: "tuan@example.com",
    role: "Viewer",
    status: "Block",
    lastActive: "2025-07-03 08:51",
    created: "2023-12-01",
  },
];

export default function UserPage() {
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  const getRoleStyle = (role: string) => {
    switch (role) {
      case "Admin":
        return "bg-red-800 text-white px-2 py-0.5 rounded";
      case "Editor":
        return "bg-blue-800 text-white px-2 py-0.5 rounded";
      case "Viewer":
        return "bg-gray-700 text-white px-2 py-0.5 rounded";
      default:
        return "";
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-700 text-white px-2 py-0.5 rounded";
      case "Invited":
        return "bg-yellow-600 text-white px-2 py-0.5 rounded";
      case "Suspended":
        return "bg-red-700 text-white px-2 py-0.5 rounded";
      default:
        return "";
    }
  };

  return (
    <>
      <div className="flex flex-col">
        <TagPageCustom
          title="Document Admin"
          subtitle={["Upload", "Index", "Manage"]}
          actions={[{ label: "Help" }, { label: "Settings" }]}
        />

        <div className="flex-1 pt-6">
          <div className="grid grid-cols-12 gap-6">
            <CardCustom title="Bộ lọc" className="col-span-4 flex flex-col">
              <div className="">
                <input
                  type="text"
                  placeholder="Tìm theo tên hoặc email"
                  className="border border-gray-200 dark:border-gray-600  rounded-md p-2 w-full"
                />
              </div>
              <div className="mt-3">
                <FilterTabs
                  label="Role"
                  tabs={roles}
                  selectedTabs={selectedRoles}
                  onSelectTab={(newSelected) => setSelectedRoles(newSelected)}
                />
              </div>
              <div className="mt-3">
                <FilterTabs
                  label="Status"
                  tabs={status}
                  selectedTabs={selectedStatus}
                  onSelectTab={(newSelected) => setSelectedStatus(newSelected)}
                />
              </div>
              <div className="mt-3">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="text-blue-600 col-span-1 border border-gray-200 dark:border-gray-600  rounded flex justify-between my-auto py-3 px-2">
                    <span className="font-bold">Active</span>
                    <div className="text-center font-semibold">96</div>
                  </div>

                  <div className="text-red-500 col-span-1 border border-gray-200 dark:border-gray-600  rounded flex justify-between my-auto py-3 px-2">
                    <span className="font-bold">Block</span>
                    <div className="text-center font-semibold">2</div>
                  </div>
                </div>
              </div>
            </CardCustom>

            <CardCustom
              title="Quản lý người dùng"
              className="col-span-8 flex flex-col h-full"
              actions={[{ label: "Export CSV" }, { label: "Delete" }]}
            >
              <div className="flex-1 overflow-y-auto">
                <table className="w-full text-sm border-collapse">
                  <thead className="bg-gray-100 dark:bg-gray-800 sticky top-0">
                    <tr>
                      <th className="text-left p-2">Tên</th>
                      <th className="text-left p-2">Email</th>
                      <th className="text-left p-2">Vai trò</th>
                      <th className="text-left p-2">Trạng thái</th>
                      <th className="text-left p-2">Cập nhật</th>
                      <th className="text-right p-2">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user, i) => (
                      <tr
                        key={i}
                        className="border-b border-gray-200 dark:border-gray-700"
                      >
                        <td className="p-2">{user.name}</td>
                        <td className="p-2">{user.email}</td>
                        <td className="p-2">{user.role}</td>
                        <td className="p-2">
                          <StatusBadgeCustom status={user.status} />
                        </td>
                        <td className="p-2">{user.lastActive}</td>
                        <td className="p-2 text-right">
                          <ButtonCustom
                            label="View"
                            variant="outline"
                            size="sm"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-between items-center mt-3 text-sm text-gray-500 dark:text-gray-400">
                <span>Hiển thị 1–5 / 42</span>
                <div className="space-x-2">
                  <ButtonCustom label="Prev" variant="outline" size="sm" />
                  <ButtonCustom label="Next" variant="outline" size="sm" />
                </div>
              </div>
            </CardCustom>
          </div>
        </div>
      </div>
    </>
  );
}
