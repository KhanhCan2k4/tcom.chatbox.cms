interface IAction {
  label: string;
  onClick?: () => void;
}

interface ITagPageCustomProps {
  title: string;
  subtitle?: string[];
  actions?: IAction[];
}

export default function TagPageCustom({
  title,
  subtitle,
  actions,
}: ITagPageCustomProps) {
  return (
    <div className="flex justify-between items-stretch pb-4 border-b dark:border-gray-700 border-gray-300">
      <div className="flex flex-col justify-between gap-3">
        <h2 className="text-xl font-semibold dark:text-gray-200 text-gray-900">
          {title}
        </h2>

        {actions && actions.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {actions.map((action, idx) => (
              <button
                key={idx}
                onClick={action.onClick}
                className="px-3 py-1.5 text-sm rounded-md border cursor-pointer
                           dark:border-gray-600 border-gray-300
                           dark:bg-gray-800 bg-white
                           dark:text-gray-200 text-gray-800
                           hover:bg-gray-100 dark:hover:bg-gray-700 
                           transition-colors"
              >
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {subtitle && subtitle.length > 0 && (
        <div className="flex items-end flex-wrap gap-2">
          {subtitle.map((item, idx) => (
            <span
              key={idx}
              className="px-3 py-1.5 text-sm rounded-md border 
                         dark:border-gray-600 border-gray-300
                         dark:bg-gray-800 bg-gray-100
                         dark:text-gray-300 text-gray-700"
            >
              {item}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
