export type TUserFilter = {
  page?: number;
  size?: number;
  search?: string;
  roles?: string[];
  status?: string[];
};

// Convert filter to query string for API
export function buildUserQuery(filter: TUserFilter): string {
  const params = new URLSearchParams();

  if (filter.page) params.append("page", filter.page.toString());
  if (filter.size) params.append("size", filter.size.toString());
  if (filter.search) params.append("search", filter.search);
  if (filter.roles && filter.roles.length > 0)
    params.append("roles", filter.roles.join(","));
  if (filter.status && filter.status.length > 0)
    params.append("status", filter.status.join(","));

  return params.toString();
}
