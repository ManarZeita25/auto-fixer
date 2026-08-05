import { isAxiosError } from "axios";

export const apiRequest = async <T>(
  request: () => Promise<{ data: T }>,
  errorMessage: string,
): Promise<T> => {
  try {
    const response = await request();
    return response.data;
  } catch (error) {
    if (isAxiosError<{ message?: string }>(error)) {
      throw new Error(error.response?.data?.message ?? errorMessage, {
        cause: error,
      });
    }
    throw new Error(errorMessage, { cause: error });
  }
};
