import { Link, useLocation } from "react-router";

interface LinkCustomProps {
  href: string;
  icon?: React.ReactNode;
  label: string;
  variant?: "sidebar" | "default";
}

export default function LinkCustom({
  href,
  icon,
  label,
  variant,
}: LinkCustomProps) {
  const location = useLocation();
  const isActive = location.pathname === href;

  let baseStyle = "flex items-center gap-3 px-3 py-3 text-sm transition";

  // Style theo loại link
  let variantStyle = "";
  if (variant === "sidebar") {
    variantStyle = `border-l-4 uppercase font-bold 
    ${
      isActive
        ? "text-blue-600 bg-blue-50 dark:bg-gray-800 border-l-blue-600 shadow-[inset_8px_0_8px_-6px_rgba(59,130,246,0.7)]"
        : "text-gray-600 dark:text-gray-300 hover:text-blue-500 hover:border-l-blue-600 border-l-transparent hover:shadow-[inset_8px_0_8px_-6px_rgba(59,130,246,0.7)]"
    }`;
  } else {
    variantStyle = "text-gray-700 dark:text-gray-200 hover:text-blue-600";
  }

  return (
    <Link to={href} className={`${baseStyle} ${variantStyle}`}>
      {icon && <span>{icon}</span>}
      <span>{label}</span>
    </Link>
  );
}
