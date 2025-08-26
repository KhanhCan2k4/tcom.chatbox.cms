import {
  ButtonCustom,
  CheckboxCustom,
  StatusBadgeCustom,
} from "../../components/common";

interface FileItem {
  id: number;
  name: string;
  size: string;
  chunks: number;
  status: string;
  updated: string;
}

interface DocumentTableProps {
  files: FileItem[];
  selectedFiles: number[];
  setSelectedFiles: (ids: number[]) => void;
  toggleSelect: (id: number) => void;
}

export default function DocumentTable({
  files,
  selectedFiles,
  setSelectedFiles,
  toggleSelect,
}: DocumentTableProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="mb-3 flex justify-end">
        <div className="relative w-2/3">
          <input
            type="text"
            placeholder="Search documents..."
            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-600
             bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-blue-500
             focus:border-blue-500 outline-none transition-all"
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 hover:text-blue-500 cursor-pointer"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
            />
          </svg>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-sm border-collapse">
          <thead className="bg-gray-100 dark:bg-gray-800 sticky top-0">
            <tr>
              <th className="p-2">
                <div className="flex items-center justify-center">
                  <CheckboxCustom
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedFiles(files.map((f) => f.id));
                      } else {
                        setSelectedFiles([]);
                      }
                    }}
                    checked={
                      selectedFiles.length > 0 &&
                      selectedFiles.length === files.length
                    }
                    variant="success"
                  />
                </div>
              </th>
              <th className="text-left p-2">Name</th>
              <th className="text-left p-2">Size</th>
              <th className="text-left p-2">Chunks</th>
              <th className="text-left p-2">Status</th>
              <th className="text-left p-2">Updated</th>
              <th className="text-right p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {files.map((f) => (
              <tr
                key={f.id}
                className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/20"
              >
                <td className="p-4 flex items-center justify-center">
                  <CheckboxCustom
                    checked={selectedFiles.includes(f.id)}
                    onChange={() => toggleSelect(f.id)}
                    variant="success"
                  />
                </td>
                <td className="p-2">{f.name}</td>
                <td className="p-2">{f.size}</td>
                <td className="p-2">{f.chunks}</td>
                <td className="p-2">
                  <StatusBadgeCustom status={f.status} />
                </td>
                <td className="p-2">{f.updated}</td>
                <td className="p-2 text-right">
                  <ButtonCustom label="View" variant="outline" size="sm" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-3 text-sm text-gray-500 dark:text-gray-400">
        <span>Showing {files.length} documents</span>
        <div className="space-x-2">
          <ButtonCustom label="Prev" variant="outline" size="sm" />
          <ButtonCustom label="Next" variant="outline" size="sm" />
        </div>
      </div>
    </div>
  );
}
