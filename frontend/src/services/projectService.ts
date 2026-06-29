import api from "./api";
import type { Project } from "../types/project";

interface ProjectFilters {
  startDate?: string;
  endDate?: string;
}

// Fetches projects from backend with optional date filters
// Filters are sent as query parameters
export async function fetchProjectsApi(filters: ProjectFilters): Promise<Project[]> {
  const res = await api.get("/api/projects", {
    params: filters,
  });

  return res.data;
}

// Triggers backend scraper job
export async function runScraperApi(): Promise<void> {
  await api.post("/api/scraper/run");
}