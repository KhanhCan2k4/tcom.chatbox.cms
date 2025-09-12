import { useRef, useState } from "react";
import Icons from "../../constants/icons";
import { Permission } from "../../constants/enum";
import { createDocumentTitle } from "../../utils/document";
import {
  useDeleteFile,
  useFiles,
  useRenameFile,
} from "../../hooks/file/use-file";
import { ButtonCustom } from "../../components/common";

export default function FileList({
  can,
  setSelectedServerFile,
  setFormDocument,
}: {
  can: (permission: Permission) => boolean;
  setSelectedServerFile: (fileName: string) => void;
  setFormDocument: (form: {
    id: string;
    title: string;
    description: string;
  }) => void;
}) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [menuDirection, setMenuDirection] = useState<"up" | "down">("down");
  const [editingFile, setEditingFile] = useState<string | null>(null);
  const [newName, setNewName] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const containerRef = useRef<HTMLDivElement>(null);
  const { data: filesData, isLoading: isLoadingFiles } = useFiles();
  const renameFile = useRenameFile();
  const deleteFile = useDeleteFile();

  const toggleMenu = (file: string, e: React.MouseEvent<HTMLButtonElement>) => {
    if (openMenu === file) {
      setOpenMenu(null);
      return;
    }

    const container = containerRef.current;
    if (container) {
      const containerRect = container.getBoundingClientRect();
      const itemRect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      if (itemRect.bottom > containerRect.top + containerRect.height / 2) {
        setMenuDirection("up");
      } else {
        setMenuDirection("down");
      }
    }
    setOpenMenu(file);
  };

  const handleRename = (oldName: string) => {
    if (newName.trim() && newName !== oldName) {
      renameFile.mutate({ filePath: oldName, fileName: newName });
    }
    setEditingFile(null);
    setNewName("");
  };

  if (isLoadingFiles)
    return <div className="text-gray-500 text-sm">Loading files...</div>;

  if (!filesData || filesData.data.length === 0)
    return (
      <div className="text-gray-400 text-sm text-center italic">
        No files available
      </div>
    );

  const totalFiles = filesData.data.length;
  const totalPages = Math.ceil(totalFiles / pageSize);
  const startIndex = (page - 1) * pageSize;
  const currentFiles = filesData.data.slice(startIndex, startIndex + pageSize);

  return (
    <div className="flex flex-col gap-2">
      <div
        ref={containerRef}
        className="divide-y divide-gray-200 rounded-lg relative max-h-96 overflow-y-auto min-h-60"
      >
        {currentFiles.map((f) => (
          <div
            key={f}
            className={`flex items-center justify-between py-2 px-2 relative transition border-none ${
              openMenu === f
                ? "bg-gray-100 dark:bg-gray-700 overflow-visible"
                : "hover:bg-gray-50 dark:hover:bg-gray-800"
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Icons.CiFileOn className="w-6 h-6 text-gray-400 flex-shrink-0" />
              {editingFile === f ? (
                <input
                  value={newName}
                  autoFocus
                  onChange={(e) => setNewName(e.target.value)}
                  onBlur={() => handleRename(f)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleRename(f);
                    if (e.key === "Escape") {
                      setEditingFile(null);
                      setNewName("");
                    }
                  }}
                  style={{
                    width: `${Math.max(f.length, 1)}ch`,
                    minWidth: "8rem",
                  }}
                  className="text-sm px-2 py-1 rounded-md border border-gray-300 dark:border-gray-600
             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
             bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200 transition duration-150"
                />
              ) : (
                <span
                  onClick={() => {
                    if (can(Permission.File_Update)) {
                      setEditingFile(f);
                      setNewName(f);
                    }
                  }}
                  className="truncate text-sm text-gray-700 dark:text-gray-200 cursor-pointer"
                  title={f}
                >
                  {f}
                </span>
              )}
            </div>
            <button
              onClick={(e) => toggleMenu(f, e)}
              className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 cursor-pointer"
            >
              <Icons.BiDotsHorizontalRounded className="w-5 h-5 text-gray-500 dark:text-gray-300" />
            </button>
            {openMenu === f && (
              <>
                <div
                  className="fixed inset-0 bg-black/5 z-10"
                  onClick={() => setOpenMenu(null)}
                />
                <div
                  className={`absolute right-0 w-44 rounded-xl 
                  bg-white dark:bg-gray-800 shadow-xl border-gray-200 border dark:border-gray-700 
                  ring-1 ring-black/5 z-20 overflow-hidden animate-fadeIn
                  ${menuDirection === "down" ? "top-full mt-1" : "bottom-full mb-1"}`}
                >
                  <div className="flex flex-col">
                    {can(Permission.Document_Create) && (
                      <button
                        onClick={() => {
                          setSelectedServerFile(f);
                          setFormDocument({
                            id: "",
                            title: createDocumentTitle(f),
                            description: "",
                          });
                          setOpenMenu(null);
                        }}
                        className="px-4 py-2 text-sm text-blue-600 dark:text-blue-400 text-left 
                        hover:bg-blue-50 dark:hover:bg-gray-700 transition cursor-pointer"
                      >
                        Create new document
                      </button>
                    )}
                    {can(Permission.File_Update) && (
                      <button
                        onClick={() => {
                          setEditingFile(f);
                          setNewName(f);
                          setOpenMenu(null);
                        }}
                        className="px-4 py-2 text-sm text-blue-600 dark:text-blue-400 text-left 
                        hover:bg-blue-50 dark:hover:bg-gray-700 transition cursor-pointer"
                      >
                        Rename file
                      </button>
                    )}
                    {can(Permission.File_Delete) && (
                      <button
                        onClick={() => {
                          deleteFile.mutate(f);
                          setOpenMenu(null);
                        }}
                        className="px-4 py-2 text-sm text-red-600 dark:text-red-400 text-left 
                        hover:bg-red-50 dark:hover:bg-gray-700 transition cursor-pointer"
                      >
                        Delete file
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center mt-3 text-sm text-gray-500 dark:text-gray-400">
        <span>
          Show {(page - 1) * pageSize + 1} –{" "}
          {Math.min(page * pageSize, totalFiles)} / {totalFiles}
        </span>
        <div className="flex items-center gap-2">
          <ButtonCustom
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            label="Prev"
            variant="outline"
            size="sm"
          />
          <ButtonCustom
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            label="Next"
            variant="outline"
            size="sm"
          />
        </div>
      </div>
    </div>
  );
}
