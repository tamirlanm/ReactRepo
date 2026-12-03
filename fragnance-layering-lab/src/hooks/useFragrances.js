import { useGetFragrancesQuery } from "../store/catalogApi";

export function useFragrances(path) {
  const { currentData, isFetching, isError, error, refetch } =
    useGetFragrancesQuery(path);

  return {
    loading: isFetching || (!currentData && !isError),
    data: currentData?.items ?? null,
    error: isError ? error : null,
    cached: currentData?.cached ?? false,
    retry: () => void refetch(),
  };
}