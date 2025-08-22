import { useState } from "react";
import ButtonCustom from "../components/common/button-custom";
import CardCustom from "../components/common/card-custom";
import InputCustom from "../components/common/input-custom";
import StatCustom from "../components/common/stat-custom";
import StatusBadgeCustom from "../components/common/status-badge-custom";
import TagPageCustom from "../components/common/tag-page";

export default function DocumentPage() {
  const [files, setFiles] = useState([
    {
      name: "proposal.pdf",
      size: "2.3 MB",
      chunks: 28,
      status: "Indexed",
      updated: "2025-08-21 10:32",
    },
    {
      name: "meeting-notes.docx",
      size: "1.1 MB",
      chunks: 14,
      status: "Uploading",
      updated: "2025-08-21 09:10",
    },
    {
      name: "dataset.csv",
      size: "12.0 MB",
      chunks: 120,
      status: "Error",
      updated: "2025-08-20 17:48",
    },
    {
      name: "proposal.pdf",
      size: "2.3 MB",
      chunks: 28,
      status: "Indexed",
      updated: "2025-08-21 10:32",
    },
    {
      name: "meeting-notes.docx",
      size: "1.1 MB",
      chunks: 14,
      status: "Uploading",
      updated: "2025-08-21 09:10",
    },
    {
      name: "dataset.csv",
      size: "12.0 MB",
      chunks: 120,
      status: "Error",
      updated: "2025-08-20 17:48",
    },
    {
      name: "proposal.pdf",
      size: "2.3 MB",
      chunks: 28,
      status: "Indexed",
      updated: "2025-08-21 10:32",
    },
    {
      name: "meeting-notes.docx",
      size: "1.1 MB",
      chunks: 14,
      status: "Uploading",
      updated: "2025-08-21 09:10",
    },
    {
      name: "dataset.csv",
      size: "12.0 MB",
      chunks: 120,
      status: "Error",
      updated: "2025-08-20 17:48",
    },
  ]);

  return (
    <div className="flex flex-col">
      <TagPageCustom
        title="Document Admin"
        subtitle={["Upload", "Index", "Manage"]}
        actions={[{ label: "Help" }, { label: "Settings" }]}
      />

      <div className="flex-1 pt-6">
        <div className="grid grid-cols-12 gap-6">
          <CardCustom
            title="Nguồn dữ liệu"
            className="col-span-4 flex flex-col"
          >
            <div
              className="border-2 border-dashed border-gray-300 text-gray-500
              dark:border-gray-600 dark:text-gray-400
              rounded-lg h-40 flex items-center flex-col justify-center text-sm"
            >
              Kéo & thả file hoặc chọn file <br />
              <strong className="text-xs">
                PDF, DOCX, TXT, CSV, Markdown...
              </strong>
            </div>

            <div className="mt-3 flex justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>12 tài liệu · 48.2 MB</span>
              <ButtonCustom
                variant="outline"
                size="sm"
                label="Clear"
                color="green"
              />
            </div>

            <div className="mt-3">
              <InputCustom
                type="text"
                label="Search document by filename"
                sizes="sm"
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
              {files.map((f, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center px-2 py-1 text-sm"
                >
                  <span>{f.name}</span>
                  <StatusBadgeCustom status={f.status} />
                </div>
              ))}
            </div>
          </CardCustom>

          <CardCustom
            title="Quản lý tài liệu"
            className="col-span-8 flex flex-col h-full"
            actions={[{ label: "Export CSV" }, { label: "Delete" }]}
          >
            <div className="flex-1 overflow-y-auto">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-gray-100 dark:bg-gray-800 sticky top-0">
                  <tr>
                    <th className="text-left p-2">Tên</th>
                    <th className="text-left p-2">Kích thước</th>
                    <th className="text-left p-2">Chunks</th>
                    <th className="text-left p-2">Trạng thái</th>
                    <th className="text-left p-2">Cập nhật</th>
                    <th className="text-right p-2">Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {files.map((f, i) => (
                    <tr
                      key={i}
                      className="border-b border-gray-200 dark:border-gray-700"
                    >
                      <td className="p-2">{f.name}</td>
                      <td className="p-2">{f.size}</td>
                      <td className="p-2">{f.chunks}</td>
                      <td className="p-2">
                        <StatusBadgeCustom status={f.status} />
                      </td>
                      <td className="p-2">{f.updated}</td>
                      <td className="p-2 text-right">
                        <ButtonCustom
                          label="View"
                          variant="outline"
                          size="sm"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-center mt-3 text-sm text-gray-500 dark:text-gray-400">
              <span>Hiển thị 1–5 / 42</span>
              <div className="space-x-2">
                <ButtonCustom label="Prev" variant="outline" size="sm" />
                <ButtonCustom label="Next" variant="outline" size="sm" />
              </div>
            </div>
          </CardCustom>
        </div>
      </div>
    </div>
  );
}
