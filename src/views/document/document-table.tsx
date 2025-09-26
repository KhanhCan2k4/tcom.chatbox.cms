import { useEffect, useState } from "react";
import {
  ButtonCustom,
  ModalCustom,
  StatusBadgeCustom,
} from "../../components/common";
import Icons from "../../constants/icons";
import type { DocumentResponseData } from "../../api/document-api";
import {
  AllowedFileTypes,
  DocumentStatus,
  Permission,
} from "../../constants/enum";
import {
  useDeleteDocument,
  useDetailDocument,
} from "../../hooks/document/use-document";
import dayjs from "dayjs";
import { getFileBuffer } from "../../api/file-api";
import { formatSize } from "../../utils/document";
import { useNavigate } from "react-router-dom";
import URLS from "../../constants/urls";
import { toast } from "react-toastify";
import { useCan } from "../../hooks/auth/use-can";
import DOMPurify from "dompurify";

export default function DocumentTable({
  docs,
  onEdit,
}: {
  docs: DocumentResponseData[];
  onEdit: (doc: DocumentResponseData) => void;
}) {
  const [showModal, setShowModal] = useState(false);
  const deleteDoc = useDeleteDocument();
  const [fileUrl, setFileUrl] = useState("");
  const [docHtml, setDocHtml] = useState<string | null>(null);
  const [contentType, setContentType] = useState<string | null>(
    AllowedFileTypes.pdf,
  );
  const navigate = useNavigate();
  const { can } = useCan();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const detailDoc = useDetailDocument(selectedId || "");

  const handleShowDocument = (doc: DocumentResponseData) => {
    setSelectedId(doc.id);
    setShowModal(true);
  };

  useEffect(() => {
    const fetchBuffer = async () => {
      if (detailDoc.data?.data.filePath) {
        try {
          const { fileURL, html, contentType } = await getFileBuffer(
            detailDoc.data.data.filePath,
          );
          if (contentType !== AllowedFileTypes.pdf && !html) {
            toast.error("Cannot preview this document type!");
            setShowModal(false);
            return;
          }
          setFileUrl(fileURL);
          setDocHtml(html);
          setContentType(contentType);
        } catch (error) {
          toast.error("Failed to load document!");
          setShowModal(false);
        }
      }
    };
    fetchBuffer();
  }, [detailDoc.data?.data]);

  const handleDeleteDocument = (id: string) => {
    deleteDoc.mutate(id);
  };
  const handleCloseModal = () => {
    setShowModal(false);
    setFileUrl("");
    setDocHtml(null);
    setSelectedId(null);
  };
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-sm border-collapse">
          <thead className="bg-gray-100 sticky top-0">
            <tr>
              <th className="text-start p-2">Document Name</th>
              <th className="text-center p-2">Size</th>
              <th className="text-center p-2">Status</th>
              <th className="text-center p-2">Created</th>
              <th className="text-center p-2">Modified</th>
              <th className="text-center p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {docs && docs.length > 0 ? (
              docs.map((d) => (
                <tr
                  key={d.id}
                  className="border-b border-gray-200  hover:bg-gray-50 "
                >
                  <td
                    className="p-2 w-60 max-w-60 truncate cursor-pointer"
                    onClick={() => handleShowDocument(d)}
                  >
                    {d.title}
                  </td>
                  <td className="p-2 text-center font-bold">
                    {formatSize(d.size)}
                  </td>
                  <td className="p-2 text-center">
                    <StatusBadgeCustom status={DocumentStatus[d.status]} />
                  </td>
                  <td className="p-2 text-center">
                    {dayjs(d.createdAt).format("DD/MM/YYYY")}
                  </td>
                  <td className="p-2 text-center">
                    {dayjs(d.updatedAt).fromNow()}
                  </td>
                  <td className="p-2 text-center space-x-2">
                    {can(Permission.Document_Get) && (
                      <ButtonCustom
                        variant="icon"
                        color="blue"
                        size="sm"
                        onClick={() => navigate(URLS.DOCUMENT_DETAIL(d.id))}
                        icon={<Icons.ViewIcon />}
                      />
                    )}
                    {can(Permission.Document_Update) && (
                      <ButtonCustom
                        variant="icon"
                        size="sm"
                        color="yellow"
                        onClick={() => onEdit(d)}
                        icon={<Icons.EditIcon />}
                      />
                    )}
                    {can(Permission.Document_Delete) && (
                      <ButtonCustom
                        variant="icon"
                        color="red"
                        size="sm"
                        onClick={() => handleDeleteDocument(d.id)}
                        icon={<Icons.DeleteIcon />}
                      />
                    )}
                    {!can(Permission.Document_Get) &&
                      !can(Permission.Document_Update) &&
                      !can(Permission.Document_Delete) && (
                        <span className="text-gray-400 italic">No actions</span>
                      )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="p-4 text-center text-gray-500 italic"
                >
                  Not found documents!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <ModalCustom
        open={showModal}
        onClose={handleCloseModal}
        title="View Document"
        size="5xl"
      >
        {contentType === AllowedFileTypes.pdf ? (
          <iframe
            src={fileUrl}
            width="100%"
            height="600px"
            style={{ border: "none" }}
          />
        ) : (
          <div
            className="max-h-[600px] overflow-y-auto p-4"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(docHtml || ""),
            }}
          />
        )}
      </ModalCustom>
    </div>
  );
}
