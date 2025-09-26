import { useNavigate, useParams } from "react-router-dom";
import { useDetailDocument } from "../hooks/document/use-document";
import { useEffect } from "react";
import { usePagination } from "../hooks/pagination/use-pagination";
import { useDocumentChunks } from "../hooks/document/use-detail";
import {
  CardCustom,
  StatusBadgeCustom,
  TagPageCustom,
  ButtonCustom,
} from "../components/common";
import { formatSize } from "../utils/document";
import { DocumentStatus } from "../constants/enum";
import Icons from "../constants/icons";
import dayjs from "dayjs";
import ChunkList from "../views/document/detail/chunk-list";
import ProgressBar from "../components/common/progress-bar";

export default function DocumentDetailPage() {
  const navigate = useNavigate();
  const { id = "" } = useParams<{ id: string }>();
  const { page, size, keyword, handlePageChange } = usePagination(5);
  const {
    data,
    isLoading,
    error,
    refetch: refetchChunks,
  } = useDetailDocument(id);

  const { data: chunkData, isLoading: isLoadingChunks } = useDocumentChunks(
    id,
    page,
    size,
  );

  const chunks = chunkData?.data?.data ?? [];
  const totalChunks = chunkData?.data?.total ?? 0;
  const doc = data?.data;

  useEffect(() => {
    document.title = "Document Detail - TCOM";
  }, []);

  let mainContent;

  if (!id) {
    mainContent = <div className="p-4">Waiting for document ID...</div>;
  } else if (isLoading) {
    mainContent = <div className="p-4">Loading document...</div>;
  } else if (error || !doc) {
    mainContent = <div className="p-4">Document not found</div>;
  } else {
    mainContent = (
      <>
        <CardCustom className="p-4 md:p-6">
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">{doc.title}</h1>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <p>
                <span className="font-medium">Size:</span>{" "}
                {formatSize(doc.size)}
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
                {doc.author || "Unknown"}
              </p>
            </div>
            <div className="rounded-md">
              <p>
                <span className="font-medium">Description:</span>
              </p>
              {doc.description && doc.description.trim() ? (
                <div className="py-3 text-sm text-gray-700 whitespace-pre-line w-full">
                  {doc.description}
                </div>
              ) : (
                <div className="py-3 text-sm text-gray-400 italic">
                  No description available
                </div>
              )}
            </div>
          </div>
        </CardCustom>

        <CardCustom className="p-4 md:p-6">
          <div className="space-y-4">
            <div className="flex justify-start items-center gap-2">
              <h2 className="text-lg font-semibold">
                Content processed (Chunks)
              </h2>
              <ButtonCustom
                variant="icon"
                size="sm"
                icon={<Icons.RefreshIcon />}
                onClick={() => refetchChunks()}
              />
            </div>

            <ProgressBar value={doc.progress} />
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
      </>
    );
  }

  return (
    <div className="p-6 flex flex-col gap-6">
      <TagPageCustom title="Document detail" onBack={() => navigate(-1)} />
      {mainContent}
    </div>
  );
}
