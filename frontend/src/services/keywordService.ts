import api from "./api";
import type { Keyword } from "../types/keyword";

// Fetches all keywords from backend
export async function fetchKeywordsApi(): Promise<Keyword[]> {
  const res = await api.get("/api/keywords");
  return res.data;
}

// Sends a new keyword to backend for storage
export async function addKeywordApi(keyword: string): Promise<void> {
  await api.post("/api/keywords", { keyword });
}

// Deletes a specific keyword (URL-encoded for safety)
export async function deleteKeywordApi(keyword: string): Promise<void> {
  await api.delete(`/api/keywords/${encodeURIComponent(keyword)}`);
}

// Removes all keywords from backend
export async function clearKeywordsApi(): Promise<void> {
  await api.delete("/api/keywords");
}