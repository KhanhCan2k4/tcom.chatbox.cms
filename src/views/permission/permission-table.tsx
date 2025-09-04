import type { TPermission, TRolePayload } from "../../api/role-api";
import ToggleCustom from "../../components/common/toggle-custom";

export default function PermissionTable({
  permissions,
  newRole,
  setNewRole,
}: {
  permissions: Record<string, TPermission[]>;
  newRole: TRolePayload;
  setNewRole: React.Dispatch<React.SetStateAction<TRolePayload>>;
}) {
  const togglePermission = (perm_id: string) => {
    setNewRole((prev) => {
      const exists = prev.permissions.includes(perm_id);
      return {
        ...prev,
        permissions: exists
          ? prev.permissions.filter((id) => id !== perm_id)
          : [...prev.permissions, perm_id],
      };
    });
  };
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left">Feature</th>
            <th className="px-4 py-2 text-center">View</th>
            <th className="px-4 py-2 text-center">Create</th>
            <th className="px-4 py-2 text-center">Update</th>
            <th className="px-4 py-2 text-center">Delete</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(permissions).map(([group, perms]) => {
            const getPerm = (action: string) =>
              (perms as TPermission[]).find((p) =>
                p.name.toLowerCase().includes(action),
              );

            return (
              <tr key={group} className="hover:bg-gray-50">
                <td className="px-4 py-2 font-semibold">{group}</td>
                {["get", "create", "update", "delete"].map((action) => {
                  const perm = getPerm(action);
                  return (
                    <td key={action} className="px-4 py-2 text-center">
                      {perm && (
                        <ToggleCustom
                          enabled={newRole.permissions.includes(perm.id)}
                          onToggle={() => togglePermission(perm.id)}
                        />
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
