import { useParams } from "react-router-dom";
import { useDetailDocument } from "../hooks/document/use-document";
import { useState } from "react";
import { usePagination } from "../hooks/pagination/use-pagination";
import { useDocumentChunks } from "../hooks/document/use-detail";
import {
  CardCustom,
  ModalCustom,
  StatusBadgeCustom,
  TagPageCustom,
} from "../components/common";
import { formatSize } from "../utils/document";
import { DocumentStatus } from "../constants/enum";
import Icons from "../constants/icons";
import dayjs from "dayjs";
import ChunkList from "../views/document/detail/chunk-list";

export default function DocumentDetailPage() {
  const { id = "" } = useParams<{ id: string }>();
  const { page, size, keyword, handlePageChange } = usePagination(5);
  const { data, isLoading, error } = useDetailDocument(id);
  const { data: chunkData, isLoading: isLoadingChunks } = useDocumentChunks(
    id,
    page,
    size,
  );
  const [open, setOpen] = useState<string | null>(null);
  const doc = data?.data;
  const chunks = chunkData?.data?.data ?? [];
  const totalChunks = chunkData?.data?.total ?? 0;

  const toggle = (key: string) => {
    setOpen(open === key ? null : key);
  };

  if (!id) return <div className="p-6">Waiting for document ID...</div>;
  if (isLoading) return <div className="p-6">Loading document...</div>;
  if (error || !doc) return <div className="p-6">Document not found</div>;

  return (
    <div className="p-6 flex flex-col gap-6">
      <TagPageCustom title="Document detail" />
      <CardCustom className="p-4 md:p-6">
        <div className="space-y-4">
          <h1 className="text-2xl font-bold">{doc.title}</h1>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <p>
              <span className="font-medium">Size:</span> {formatSize(doc.size)}
            </p>
            <p>
              <span className="font-medium">Status:</span>{" "}
              <StatusBadgeCustom status={DocumentStatus[doc.status]} />
            </p>
            <p className="flex items-center gap-2">
              <Icons.CalendarIcon className="w-4 h-4" />
              <span className="font-medium">Created at:</span>{" "}
              {dayjs(doc.createdAt).format("DD/MM/YYYY HH:mm")}
            </p>
            <p>
              <span className="font-medium">Author:</span>{" "}
              {doc.createdByUserId || "Unknown"}
            </p>
          </div>
          <div className="rounded-md">
            {doc.description && doc.description.trim() ? (
              <>
                <button
                  onClick={() => toggle("desc")}
                  className="flex justify-between items-center w-full px-4 py-2 rounded-md border text-left text-sm font-medium hover:bg-gray-50"
                >
                  <span>Description</span>
                  <Icons.IoChevronDown
                    className={`w-5 h-5 transition-transform ${
                      open === "desc" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {open === "desc" && (
                  <div className="px-4 py-3 text-sm text-gray-700 whitespace-pre-line bg-gray-50">
                    {doc.description}
                  </div>
                )}
              </>
            ) : (
              <div className="px-4 py-3 text-sm text-gray-400 italic">
                No description available
              </div>
            )}
          </div>
        </div>
      </CardCustom>
      <CardCustom className="p-4 md:p-6">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Content processed (Chunks)</h2>
          {isLoadingChunks ? (
            <div className="text-gray-500 text-sm">Loading chunks...</div>
          ) : (
            <ChunkList
              chunks={chunks}
              total={totalChunks}
              page={page}
              size={size}
              onPageChange={(newPage) =>
                handlePageChange(newPage, size, keyword)
              }
            />
          )}
        </div>
      </CardCustom>
      <ModalCustom
        open={open === "desc"}
        onClose={() => setOpen(null)}
        title="Document Description"
        size="5xl"
      >
        <div className="p-6 text-gray-600 bg-gray-50 h-[500px] overflow-y-auto">
          {doc.description}
        </div>
      </ModalCustom>
    </div>
  );
}
