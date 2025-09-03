import { useSearchParams } from "react-router-dom";

export function usePagination(defaultSize: number) {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const size = Number(searchParams.get("size")) || defaultSize;

  const handlePageChange = (newPage: number) => {
    setSearchParams({ page: String(newPage), size: String(size) });
  };

  return { page, size, handlePageChange };
}
