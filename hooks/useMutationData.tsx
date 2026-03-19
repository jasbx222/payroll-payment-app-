import {
  useMutation,
  UseMutationResult,
  useQueryClient,
} from "@tanstack/react-query";

import { AxiosError } from "axios";

const useMutationData = <T, Variables = any>({
  serviceFN,
  key,
  onSuccess,
}: {
  serviceFN: (data: Variables) => Promise<T>;
  key: string;
  onSuccess?: (data: T) => void;
}): UseMutationResult<T, unknown, Variables, unknown> => {
  const queryClient = useQueryClient();

  const mutation = useMutation<T, unknown, Variables>({
    mutationFn: serviceFN,

    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [key] });
      if (onSuccess) onSuccess(data);
    },

    onError: (error: unknown) => {
      let message = "حدث خطأ";
      let status = 0;

      if (error instanceof AxiosError) {
        message = (error.response?.data as any)?.message || error.message;

        status = error.response?.status ?? 0;
      } else if (error instanceof Error) {
        message = error.message;
      }
    },
  });

  return mutation;
};

export default useMutationData;
