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
    <div className="flex justify-between items-center px-4 py-4 rounded-2xl border-2 dark:border-gray-700 border-gray-500 shadow-sm backdrop-blur">
      <div>
        <h2 className="text-xl font-semibold dark:text-gray-300 text-gray-900">
          {title}
        </h2>

        {subtitle && subtitle.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-1">
            {subtitle.map((item, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 text-xs rounded-full dark:bg-gray-800/50 bg-gray-400 border-2 dark:border-gray-700 border-gray-500 text-white"
              >
                {item}
              </span>
            ))}
          </div>
        )}
      </div>

      {actions && actions.length > 0 && (
        <div className="flex gap-2">
          {actions.map((action, idx) => (
            <button
              key={idx}
              onClick={action.onClick}
              className="px-3 py-1.5 cursor-pointer rounded-full border border-gray-700 bg-gray-800/50 text-gray-200 text-sm hover:bg-gray-700/70 hover:text-white transition-colors"
            >
              {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
