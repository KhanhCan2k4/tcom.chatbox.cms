import { useParams } from "react-router-dom";
import dayjs from "dayjs";
import { useDetailDocument } from "../hooks/document/use-document";
import { TagPageCustom, CardCustom } from "../components/common";
import Icons from "../constants/icons";
import { formatSize } from "../utils/document";

export default function DocumentDetailPage() {
  const { id = "" } = useParams<{ id: string }>();
  const { data, isLoading, error } = useDetailDocument(id);

  if (isLoading) return <div className="p-6">Loading...!</div>;
  if (error) return <div className="p-6">Document not found</div>;
  if (!data) return null;

  const doc = data.data;

  return (
    <div className="flex flex-col gap-6">
      <TagPageCustom title="Document detail" />
      <CardCustom>
        <div className="space-y-4">
          <h1 className="text-2xl font-bold">{doc.title}</h1>
          {doc.description && (
            <p className="text-gray-600">{doc.description}</p>
          )}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <p>
              <span className="font-medium"> Size:</span> {formatSize(doc.size)}
            </p>
            <p>
              <span className="font-medium"> Status:</span>{" "}
              {doc.status === 1 ? "Active" : "Hidden"}
            </p>
            <p className="flex items-end gap-2">
              <span className="font-medium flex items-end">
                <Icons.CalendarIcon /> Created at:
              </span>{" "}
              {dayjs(doc.createdAt).format("DD/MM/YYYY HH:mm")}
            </p>
            <p>
              <span className="font-medium"> Author:</span>{" "}
              {doc.createdByUserId}
            </p>
          </div>
        </div>
      </CardCustom>
      <CardCustom>
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Content processed (Chunks)</h2>
          <div className="space-y-2">
            {[
              "Chunk 1: Introduction to Event Management",
              "Chunk 2: Event management process",
              "Chunk 3: Risk analysis and solutions",
              "Chunk 4: Conclusion & improvement proposals",
            ].map((chunk, idx) => (
              <div
                key={idx}
                className="p-3 rounded-md bg-gray-50 border border-gray-200 text-sm text-gray-700"
              >
                {chunk}
              </div>
            ))}
          </div>
        </div>
      </CardCustom>
    </div>
  );
}
