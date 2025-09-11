import { useSearchParams } from "react-router-dom";

export function usePagination(defaultSize: number, searchKey = "q") {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get(searchKey) || "";
  const page = Number(searchParams.get("page")) || 1;
  const size = Number(searchParams.get("size")) || defaultSize;

  const handlePageChange = (
    newPage: number,
    newSize: number,
    value: string,
  ) => {
    setSearchParams({
      page: String(newPage),
      size: String(newSize),
      [searchKey]: value,
    });
  };

  return { page, size, searchKey, keyword, handlePageChange };
}
