import TagPageCustom from "../components/common/tag-page";

export default function UsersPage() {
  return (
    <>
      <TagPageCustom
        title="Users Admin"
        subtitle={["Manager users", "Roles", "Access"]}
        actions={[{ label: "Invite user" }, { label: "Settings" }]}
      />
    </>
  );
}
