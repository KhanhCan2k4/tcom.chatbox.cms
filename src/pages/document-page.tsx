import TagPageCustom from "../components/common/tag-page";

export default function DocumentPage() {
  return (
    <div>
      <TagPageCustom
        title="Document Admin"
        subtitle={["Upload", "Index", "Manage"]}
        actions={[{ label: "Help" }, { label: "Settings" }]}
      />
    </div>
  );
}
