import { useSearchParams } from "react-router-dom";

export function usePagination(defaultSize: number, searchKey = "q") {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get(searchKey) || "";
  const page = Number(searchParams.get("page")) || 1;
  const size = Number(searchParams.get("size")) || defaultSize;
  const statusParam = searchParams.get("status") || "";
  const roleParam = searchParams.get("role") || "";
  const roleArray =
    roleParam === "" ? [] : roleParam.split(",").map((r) => r.trim());
  const statusArray =
    statusParam === "" ? [] : statusParam.split(",").map((s) => s.trim());

  const handlePageChange = (
    newPage: number,
    newSize: number,
    value: string,
    status: string[] = ["1"],
    role: string[] = ["USER"],
  ) => {
    setSearchParams({
      page: String(newPage),
      size: String(newSize),
      [searchKey]: value,
      status: status.join(","),
      role: role.join(","),
    });
  };

  return {
    page,
    size,
    searchKey,
    keyword,
    status: statusArray,
    role: roleArray,
    handlePageChange,
  };
}
