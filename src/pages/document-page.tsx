import { useState } from "react";
import {
  ButtonCustom,
  CardCustom,
  StatCustom,
  StatusBadgeCustom,
  TagPageCustom,
} from "../components/common";
import DocumentTable from "../views/document/document-table";
import { mockupFiles } from "../constants/mockup-data";
import { toast } from "react-toastify";
import Icons from "../constants/icons";

export default function DocumentPage() {
  const [files, setFiles] = useState(mockupFiles);
  const [dragActive, setDragActive] = useState(false);

  const arrTypeFile = [
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/msword",
    "application/pdf",
  ];
  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleFiles = (fileList: FileList) => {
    const acceptedFiles = Array.from(fileList).filter((f) =>
      arrTypeFile.includes(f.type),
    );

    if (acceptedFiles.length === 0) {
      toast.error("Only PDF, DOC, DOCX files are allowed!");
      return;
    }

    const newFiles = acceptedFiles.map((f, i) => ({
      id: Date.now() + i,
      name: f.name,
      size: formatSize(f.size),
      chunks: Math.ceil(f.size / 50000),
      status: "Uploading",
      updated: new Date().toISOString(),
    }));

    setFiles((prev) => [...prev, ...newFiles]);
    toast.success(`${newFiles.length} file(s) added!`);
  };

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (
      e.dataTransfer.files &&
      e.dataTransfer.files.length > 0 &&
      e.dataTransfer.files
    ) {
      handleFiles(e.dataTransfer.files);
      e.dataTransfer.clearData();
    }
  };

  return (
    <div className="flex flex-col">
      <TagPageCustom title="Document Admin" />
      <div className="flex-1 overflow-y-auto pt-6">
        <div className="grid grid-cols-12 gap-6">
          <CardCustom title="Data Sources" className="col-span-4 flex flex-col">
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-lg h-40 flex items-center flex-col justify-center text-sm cursor-pointer transition
                ${
                  dragActive
                    ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                    : "border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400"
                }`}
            >
              {dragActive ? (
                <p className="text-green-600 dark:text-green-400 font-medium">
                  Drop files here...
                </p>
              ) : (
                <>
                  Drag & drop files or{" "}
                  <label className="underline cursor-pointer text-blue-500">
                    select files
                    <input
                      type="file"
                      multiple
                      hidden
                      onChange={(e) =>
                        e.target.files && handleFiles(e.target.files)
                      }
                    />
                  </label>
                  <br />
                  <strong className="text-xl flex gap-2">
                    <Icons.BsFiletypeDocx />
                    <Icons.BsFiletypePdf />
                  </strong>
                </>
              )}
            </div>

            <div className="mt-3 flex justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>{files.length} documents</span>
              <ButtonCustom
                variant="outline"
                size="sm"
                label="Clear"
                color="green"
                onClick={() => setFiles([])}
              />
            </div>

            <StatCustom
              stats={[
                {
                  value: files.filter((f) => f.status === "Indexed").length,
                  label: "Indexed",
                },
                {
                  value: files.filter((f) => f.status === "Uploading").length,
                  label: "Uploading",
                },
                {
                  value: files.filter((f) => f.status === "Error").length,
                  label: "Errors",
                },
              ]}
            />

            <div className="mt-3 space-y-2 flex-1 pr-2">
              {files.map((f) => (
                <div
                  key={f.id}
                  className="flex justify-between items-center px-2 py-1 text-sm"
                >
                  <td className="p-2 max-w-72 truncate">{f.name}</td>
                  <StatusBadgeCustom status={f.status} />
                </div>
              ))}
            </div>
          </CardCustom>

          <CardCustom
            title="Document Management"
            className="col-span-8 flex flex-col h-full"
          >
            <DocumentTable files={files} setFiles={setFiles} />
          </CardCustom>
        </div>
      </div>
    </div>
  );
}
