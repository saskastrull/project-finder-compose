import axios from "axios";

// Extracts an error message from API errors
export function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    return err.response?.data?.message || "Request failed";
  }

  return "Unexpected error occurred";
}