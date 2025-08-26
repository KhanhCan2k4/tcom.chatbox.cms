import { useState } from "react";
import {
  ButtonCustom,
  CardCustom,
  CheckboxCustom,
  StatCustom,
  StatusBadgeCustom,
  TagPageCustom,
} from "../components/common";
import DocumentTable from "../views/document/document-table";

export default function DocumentPage() {
  const [files, setFiles] = useState([
    {
      id: 1,
      name: "proposal.pdf",
      size: "2.3 MB",
      chunks: 28,
      status: "Indexed",
      updated: "2025-08-21 10:32",
    },
    {
      id: 2,
      name: "meeting-notes.docx",
      size: "1.1 MB",
      chunks: 14,
      status: "Uploading",
      updated: "2025-08-21 09:10",
    },
    {
      id: 3,
      name: "dataset.csv",
      size: "12.0 MB",
      chunks: 120,
      status: "Error",
      updated: "2025-08-20 17:48",
    },
  ]);

  const [selectedFiles, setSelectedFiles] = useState<number[]>([]);

  const toggleSelect = (id: number) => {
    setSelectedFiles((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id],
    );
  };

  const handleDelete = () => {
    setFiles((prev) => prev.filter((f) => !selectedFiles.includes(f.id)));
    setSelectedFiles([]);
  };

  return (
    <div className="flex flex-col">
      <TagPageCustom
        title="Document Admin"
        subtitle={["Upload", "Manage"]}
        actions={[{ label: "Help" }]}
      />

      <div className="flex-1 overflow-y-auto pt-6">
        <div className="grid grid-cols-12 gap-6">
          <CardCustom title="Data Sources" className="col-span-4 flex flex-col">
            <div
              className="border-2 border-dashed border-gray-300 text-gray-500
              dark:border-gray-600 dark:text-gray-400
              rounded-lg h-40 flex items-center flex-col justify-center text-sm"
            >
              Drag & drop files or select files <br />
              <strong className="text-xs">
                PDF, DOCX, TXT, CSV, Markdown...
              </strong>
            </div>

            <div className="mt-3 flex justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>{files.length} documents</span>
              <ButtonCustom
                variant="outline"
                size="sm"
                label="Clear"
                color="green"
              />
            </div>
            <StatCustom
              stats={[
                { value: 8, label: "Indexed" },
                { value: 1, label: "Uploading" },
                { value: 0, label: "Errors" },
              ]}
            />

            <div className="mt-3 space-y-2 flex-1 pr-2">
              {files.map((f) => (
                <div
                  key={f.id}
                  className="flex justify-between items-center px-2 py-1 text-sm"
                >
                  <span>{f.name}</span>
                  <StatusBadgeCustom status={f.status} />
                </div>
              ))}
            </div>
          </CardCustom>

          <CardCustom
            title="Document Management"
            className="col-span-8 flex flex-col h-full"
            actions={[
              { label: "Export CSV" },
              { label: "Delete", onClick: handleDelete },
            ]}
          >
            <DocumentTable
              files={files}
              selectedFiles={selectedFiles}
              setSelectedFiles={setSelectedFiles}
              toggleSelect={toggleSelect}
            />
          </CardCustom>
        </div>
      </div>
    </div>
  );
}
