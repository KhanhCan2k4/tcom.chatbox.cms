export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-64 bg-white border-r">
        {/* Sidebar content goes here */}
      </div>

      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}
