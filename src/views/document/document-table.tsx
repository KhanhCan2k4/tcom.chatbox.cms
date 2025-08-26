import { useState } from "react";
import {
  ButtonCustom,
  ModalCustom,
  StatusBadgeCustom,
} from "../../components/common";
import type { TDocumentTableState } from "../../constants/types";

export default function DocumentTable({
  files,
  setFiles,
}: TDocumentTableState) {
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleteName, setDeleteName] = useState<string | null>("");

  const openDeleteModal = (id: number, name: string) => {
    setDeleteId(id);
    setDeleteName(name);
    setShowModal(true);
  };

  const confirmDelete = () => {
    if (deleteId !== null) {
      setFiles((prev) => prev.filter((file) => file.id !== deleteId));
    }
    setShowModal(false);
    setDeleteId(null);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="mb-3 flex justify-end">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search documents..."
            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-600
              bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-blue-500
              focus:border-blue-500 outline-none transition-all"
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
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

      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-sm border-collapse">
          <thead className="bg-gray-100 dark:bg-gray-800 sticky top-0">
            <tr>
              <th className="text-start p-2">Name</th>
              <th className="text-center p-2">Size</th>
              <th className="text-center p-2">Chunks</th>
              <th className="text-center p-2">Status</th>
              <th className="text-center p-2">Updated</th>
              <th className="text-center p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {files.map((f) => (
              <tr
                key={f.id}
                className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/20"
              >
                <td className="p-2">{f.name}</td>
                <td className="p-2 text-center">{f.size}</td>
                <td className="p-2 text-center">{f.chunks}</td>
                <td className="p-2 text-center">
                  <StatusBadgeCustom status={f.status} />
                </td>
                <td className="p-2 text-center">{f.updated}</td>
                <td className="p-2 text-center space-x-2">
                  <ButtonCustom
                    variant="icon"
                    color="blue"
                    size="sm"
                    icon={
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="size-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                        />
                      </svg>
                    }
                  />
                  <ButtonCustom
                    variant="icon"
                    size="sm"
                    icon={
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="size-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                        />
                      </svg>
                    }
                  />
                  <ButtonCustom
                    variant="icon"
                    color="red"
                    size="sm"
                    icon={
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="size-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                        />
                      </svg>
                    }
                    onClick={() => openDeleteModal(f.id, f.name)}
                  />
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

      {showModal && (
        <ModalCustom
          title="Delete this document?"
          description={`Do you want to delete this document ${deleteName}?`}
          open={showModal}
          onClose={() => setShowModal(false)}
          buttons={[
            {
              label: "Cancel",
              variant: "outline",
              onClick: () => setShowModal(false),
              size: "sm",
            },
            {
              label: "OK",
              variant: "outline",
              onClick: () => {
                confirmDelete();
              },
              color: "red",
              size: "sm",
            },
          ]}
        />
      )}
    </div>
  );
}
