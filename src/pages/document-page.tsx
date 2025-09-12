import { useEffect, useState } from "react";
import {
  CardCustom,
  ModalCustom,
  PaginationCustom,
  TagPageCustom,
} from "../components/common";
import DocumentTable from "../views/document/document-table";
import { toast } from "react-toastify";
import Icons from "../constants/icons";
import { uploadFile } from "../api/file-api";
import { usePagination } from "../hooks/pagination/use-pagination";
import {
  useCreateDocument,
  useDocuments,
  useUpdateDocument,
  useFiles,
  useDeleteFile,
} from "../hooks/document/use-document";
import type {
  TCreateDocument,
  DocumentResponseData,
} from "../api/document-api";
import useDebounce from "../hooks/use-debounce";
import { useCan } from "../hooks/auth/use-can";
import { Permission } from "../constants/enum";
import FileList from "../views/document/file-list";

export default function DocumentPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedServerFile, setSelectedServerFile] = useState<string | null>(
    null,
  );
  const [formDocument, setFormDocument] = useState({
    id: "",
    title: "",
    description: "",
  });
  const [dragActive, setDragActive] = useState(false);
  const { page, size, searchKey, keyword, handlePageChange } = usePagination(
    5,
    "searchTitleKeyword",
  );
  const { data } = useDocuments(page, size, keyword);
  const { data: filesData, isLoading: isLoadingFiles } = useFiles();
  const deleteFileMutation = useDeleteFile();
  const createDocument = useCreateDocument();
  const updateDoc = useUpdateDocument();
  const { can } = useCan();
  const [searchValue, setSearchValue] = useState(searchKey ? keyword : "");
  const debouncedSearch = useDebounce(searchValue, 500);
  useEffect(() => {
    handlePageChange(1, size, debouncedSearch.trim());
  }, [debouncedSearch, size]);

  const arrTypeFile = [
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/pdf",
  ];

  const isInvalidFileName = (name: string) => {
    return /[\/\\:*?<>]/.test(name);
  };

  const handleUpload = async () => {
    if (!can(Permission.Document_Create)) return;

    try {
      let filePath = "";

      if (selectedServerFile) {
        filePath = selectedServerFile;
      } else if (selectedFile) {
        let finalName = selectedFile.name
          .replace(/[\/\\:*?<>]/g, "")
          .replaceAll(" ", "_");

        if (isInvalidFileName(finalName)) {
          toast.error(
            "Invalid file name! (No spaces, no colons and outside sub folders)",
          );
          return;
        }

        const formData = new FormData();
        formData.append("file", selectedFile);
        formData.append("fileName", finalName);

        const res = await uploadFile(formData);
        filePath = res.data;
      } else {
        toast.error("No file selected!");
        return;
      }

      if (filePath) {
        const payload: TCreateDocument = {
          title: formDocument.title,
          description: formDocument.description,
          filePath,
        };
        createDocument.mutate(payload);
      }

      setSelectedFile(null);
      setSelectedServerFile(null);
      setFormDocument({ id: "", title: "", description: "" });
    } catch (error) {
      console.error(error);
    }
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

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelect(e.dataTransfer.files);
      e.dataTransfer.clearData();
    }
  };

  const handleFileSelect = (files: FileList | null) => {
    if (files && files.length > 0) {
      const file = files[0];
      if (!arrTypeFile.includes(file.type)) {
        toast.error("Only PDF and DOCX files are allowed for upload!");
        return;
      }
      setSelectedFile(file);
      let finalName = file.name;
      const fnArr = finalName.split(".");
      fnArr.pop();
      finalName = fnArr.join(".");
      setFormDocument({ ...formDocument, title: finalName });
    }
  };

  const handleUpdate = async (docId: string) => {
    if (!formDocument) return;

    try {
      const payload: Partial<TCreateDocument> = {
        title: formDocument.title,
        description: formDocument.description,
      };

      updateDoc.mutate({ id: docId, payload });
      setFormDocument({ id: "", title: "", description: "" });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col">
      <TagPageCustom title="Document Admin" />
      <div className="flex-1 overflow-y-auto pt-6">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-4 flex flex-col gap-6">
            <CardCustom
              title="Data Sources"
              className="col-span-4 flex flex-col"
            >
              {can(Permission.File_Create) ? (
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
                      Drop file here...
                    </p>
                  ) : (
                    <>
                      Drag & drop file or{" "}
                      <label className="underline cursor-pointer text-blue-500">
                        select file
                        <input
                          type="file"
                          hidden
                          onChange={(e) => handleFileSelect(e.target.files)}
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
              ) : (
                <div className="border-2 border-dashed rounded-lg h-40 flex items-center flex-col justify-center text-sm cursor-not-allowed opacity-90 border-gray-200 bg-gray-50">
                  <p className="text-gray-400">
                    You don’t have permission to upload documents
                  </p>
                </div>
              )}
            </CardCustom>
            <CardCustom title="Files on Server" className="col-span-4">
              {can(Permission.File_Get) ? (
                isLoadingFiles ? (
                  <div className="text-gray-500 text-sm">Loading files...</div>
                ) : filesData?.data && filesData.data.length > 0 ? (
                  <FileList
                    filesData={filesData}
                    can={can}
                    deleteFileMutation={deleteFileMutation}
                    setSelectedServerFile={setSelectedServerFile}
                    setFormDocument={setFormDocument}
                  />
                ) : (
                  <div className="text-gray-400 text-sm text-center italic">
                    No files available
                  </div>
                )
              ) : (
                <div className="border-2 border-dashed rounded-lg h-40 flex items-center flex-col justify-center text-sm cursor-not-allowed opacity-90 border-gray-200 bg-gray-50">
                  <p className="text-gray-400">
                    You don’t have permission to view files
                  </p>
                </div>
              )}
            </CardCustom>
          </div>
          <CardCustom
            title="Document Management"
            className="col-span-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-4">
              <input
                type="text"
                placeholder="Search document..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600
                    bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-gray-100
                    placeholder-gray-400 dark:placeholder-gray-500
                    focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                    outline-none transition-all shadow-sm"
              />
            </div>
            <DocumentTable
              docs={
                (data?.data?.data as DocumentResponseData[] | undefined) ?? []
              }
              onEdit={(doc) => {
                setFormDocument({
                  id: doc.id,
                  title: doc.title,
                  description: doc.description ?? "",
                });
                setSelectedFile(null);
              }}
            />
            <PaginationCustom
              page={page}
              size={size}
              total={data?.data?.total ?? 0}
              onPageChange={(newPage) =>
                handlePageChange(newPage, size, debouncedSearch.trim())
              }
            />
          </CardCustom>
        </div>
      </div>
      <ModalCustom
        open={!!selectedFile || !!selectedServerFile || !!formDocument.id}
        title={formDocument.id ? "Update Document" : "Create Document"}
        onClose={() => {
          setSelectedFile(null);
          setFormDocument({ id: "", title: "", description: "" });
        }}
        buttons={[
          {
            label: "Close",
            onClick: () => {
              setSelectedFile(null);
              setSelectedServerFile(null);
              setFormDocument({ id: "", title: "", description: "" });
            },
            variant: "outline",
            size: "sm",
            color: "red",
          },
          {
            label: formDocument.id ? "Update" : "Upload",
            onClick: () =>
              formDocument.id ? handleUpdate(formDocument.id) : handleUpload(),
            disabled: Boolean(
              formDocument.title.length === 0 ||
                (!formDocument.id && !can(Permission.Document_Create)) ||
                (formDocument.id && !can(Permission.Document_Update)),
            ),
            variant: "outline",
            size: "sm",
            color: "green",
          },
        ]}
      >
        <div className="mt-3 space-y-3">
          <label htmlFor="title" className="block">
            <span className="block text-base font-medium text-gray-700 dark:text-gray-300 mb-1">
              Title Document
            </span>
            <input
              id="title"
              type="text"
              placeholder="Optional custom name (no spaces)"
              value={formDocument.title}
              onChange={(e) =>
                setFormDocument({ ...formDocument, title: e.target.value })
              }
              className="w-full px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600
            bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-gray-100
            placeholder-gray-400 dark:placeholder-gray-500
            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            outline-none transition-all shadow-sm"
            />
          </label>
          <label htmlFor="desc" className="block">
            <span className="block text-base font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description Document
            </span>
            <textarea
              id="desc"
              placeholder="Enter description"
              value={formDocument.description}
              onChange={(e) =>
                setFormDocument({
                  ...formDocument,
                  description: e.target.value,
                })
              }
              rows={5}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600
        bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-gray-100
        placeholder-gray-400 dark:placeholder-gray-500
        focus:ring-2 focus:ring-blue-500 focus:border-blue-500
        outline-none transition-all shadow-sm resize-y"
            />
          </label>
        </div>
      </ModalCustom>
    </div>
  );
}
