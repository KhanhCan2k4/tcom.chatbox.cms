import { Link, useLocation } from "react-router";

interface ILinkCustomProps {
  href: string;
  icon?: React.ReactNode;
  label?: string;
  variant?: "sidebar" | "default";
}

export default function LinkCustom({
  href,
  icon,
  label,
  variant,
}: ILinkCustomProps) {
  const location = useLocation();
  const isActive = location.pathname === href;
  const onlyIcon = icon && !label;

  let baseStyle = "flex items-center gap-3 px-3 py-3 text-sm transition";

  let variantStyle = "";
  if (variant === "sidebar" || onlyIcon) {
    variantStyle = `border-l-4 uppercase font-bold 
    ${
      isActive
        ? "text-blue-600 border-l-blue-600 shadow-[inset_8px_0_8px_-6px_rgba(59,130,246,0.7)]"
        : "text-gray-600 dark:text-gray-300 hover:text-blue-500 hover:border-l-blue-600 border-l-transparent hover:shadow-[inset_8px_0_8px_-6px_rgba(59,130,246,0.7)]"
    }`;
  } else {
    variantStyle = "text-gray-700 dark:text-gray-200 hover:text-blue-600";
  }

  return (
    <Link
      to={href}
      title={label}
      className={`${baseStyle} ${variantStyle} ${
        onlyIcon ? "justify-center text-xl" : ""
      }`}
    >
      {icon && <span className={onlyIcon ? "" : "text-base"}>{icon}</span>}
      {label && <span>{label}</span>}
    </Link>
  );
}
