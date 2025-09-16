import { useSearchParams } from "react-router-dom";

export function usePagination(
  defaultSize: number,
  searchKey = "q",
  defaultStatus: number = 1,
) {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get(searchKey) || "";
  const page = Number(searchParams.get("page")) || 1;
  const size = Number(searchParams.get("size")) || defaultSize;
  const status = Number(searchParams.get("status") || defaultStatus);

  const handlePageChange = (
    newPage: number,
    newSize: number,
    value: string,
    status: number = 1,
  ) => {
    setSearchParams({
      page: String(newPage),
      size: String(newSize),
      [searchKey]: value,
      status: String(status),
    });
  };

  return { page, size, searchKey, keyword, status, handlePageChange };
}
