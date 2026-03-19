import { keepPreviousData, useQuery } from "@tanstack/react-query";

type UseQueryDataProps<T> = {
  serviceFN: () => Promise<T>;
  key: string;
  page?: number;
  search?: string;
  enabled?: boolean;
  filters_by_id?: string;
  keyword?: string;
  rowsPerPage?: number;
  filters?: number | null | string;
  id?: number | null;
};

const useQueryData = <T,>({
  serviceFN,
  key,
  page,
  rowsPerPage,
  filters,
  filters_by_id,
  enabled = true,
  search,
  keyword,
  id,
}: UseQueryDataProps<T>) => {
  const query = useQuery<T>({
    queryKey: [
      key,
      page,
      rowsPerPage,
      filters,
      search,
      id,
      keyword,
      filters_by_id,
    ],
    queryFn: serviceFN,
    enabled,
    retry: 3,
    staleTime: 1000 * 60 * 10,
    refetchOnReconnect: true,
    placeholderData: keepPreviousData,
  });

  return query;
};

export default useQueryData;
