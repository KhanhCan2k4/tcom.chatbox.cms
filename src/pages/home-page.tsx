import TagPageCustom from "../components/common/tag-page";

export default function HomePage() {
  return (
    <>
      <TagPageCustom
        title="Admin Home"
        subtitle={["Overview"]}
        actions={[{ label: "Last 7 days" }, { label: "Last 30 days" }]}
      />
    </>
  );
}
