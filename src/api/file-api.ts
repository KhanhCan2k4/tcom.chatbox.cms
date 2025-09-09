import mammoth from "mammoth";
import { API_END_POINTS } from "../constants/end-points";
import api from "../lib/api";
import { AllowedFileTypes } from "../constants/enum";

export async function uploadFile(file: FormData) {
  const response = await api.post(API_END_POINTS.FILE.UPLOAD, file, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
}

export async function getFileBuffer(filePath: string) {
  const response = await api.get<ArrayBuffer>(
    API_END_POINTS.FILE.GET_BUFFER(filePath),
    { responseType: "arraybuffer" },
  );
  const contentType = response.headers["content-type"];
  let html: string | null = null;
  if (contentType === AllowedFileTypes.docx) {
    const result = await mammoth.convertToHtml({ arrayBuffer: response.data });
    html = result.value;
  }
  const fileBlob = new Blob([response.data], { type: contentType });
  const fileURL = URL.createObjectURL(fileBlob);

  return { fileURL, html, contentType };
}
