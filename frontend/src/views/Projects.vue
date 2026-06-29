<template>
  <div class="min-h-screen bg-[var(--color-backgroundcolor)] p-6">
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-[var(--color-titlecolor)]">Projects</h1>

      <button
        @click="logout"
        class="bg-[var(--color-redbutton)] hover:bg-[var(--color-redbuttonhover)] text-white px-4 py-2 rounded-lg transition"
      >
        Logout
      </button>
    </div>

    <KeywordBar
      v-if="isAdmin"
      :keywords="keywords"
      :scraping="scraping"
      @add-keyword="addKeyword"
      @delete-keyword="deleteKeyword"
      @clear-keywords="clearKeywords"
      @run-scraper="runScraper"
    />

    <ProjectFilters @filter="applyFilters" />

    <div class="grid gap-4">
      <ProjectCard
        v-for="project in projects"
        :key="project.projectId"
        :project="project"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted } from "vue";
  import { getErrorMessage } from "../services/errorHandler";
  import { useRouter } from "vue-router";
  import { getUserRole } from "../services/auth";

  import {
    fetchProjectsApi,
    runScraperApi,
  } from "../services/projectService";

  import {
    fetchKeywordsApi,
    addKeywordApi,
    deleteKeywordApi,
    clearKeywordsApi,
  } from "../services/keywordService";

  import type { Project } from "../types/project";
  import type { Keyword } from "../types/keyword";

  import KeywordBar from "../components/KeywordBar.vue";
  import ProjectCard from "../components/ProjectCard.vue";
  import ProjectFilters from "../components/ProjectFilters.vue";

  const router = useRouter();

  // Reactive state for error message
  const error = ref("");

  // Reactive state for projects and keywords
  const projects = ref<Project[]>([]);
  const keywords = ref<Keyword[]>([]);

  // Filter state
  const startDate = ref("");
  const endDate = ref("");

  // Determines if current user has admin privileges
  const isAdmin = ref(getUserRole() === "ADMIN");

  // Indicates if scraper is currently running
  const scraping = ref(false);

  // Fetches projects from backend with optional filters
  async function fetchProjects() {
    try {
      projects.value = await fetchProjectsApi({
        startDate: startDate.value || undefined,
        endDate: endDate.value || undefined,
      });
    } catch (err) {
      error.value = getErrorMessage(err);
    }
  }

  // Fetches all keywords from backend
  async function fetchKeywords() {
    try {
      keywords.value = await fetchKeywordsApi();
    } catch (err) {
      error.value = getErrorMessage(err);
    }
  }

  // Updates filters and refetches projects
  function applyFilters(filters: { startDate: string; endDate: string }) {
    startDate.value = filters.startDate;
    endDate.value = filters.endDate;
    fetchProjects();
  }

  // Adds keyword via API and refreshes the list
  async function addKeyword(keyword: string) {
    try {
      await addKeywordApi(keyword);
      await fetchKeywords();
    } catch (err) {
      error.value = getErrorMessage(err);
    }
  }

  // Deletes keyword
  async function deleteKeyword(keyword: string) {
    try {
      await deleteKeywordApi(keyword);
      await fetchKeywords();
    } catch (err) {
      error.value = getErrorMessage(err);
    }
  }

  // Deletes all keywords
  async function clearKeywords() {
    try {
      await clearKeywordsApi();
      await fetchKeywords();
    } catch (err) {
      error.value = getErrorMessage(err);
    }
  }

  // Runs backend scraper and refreshes the project list
  async function runScraper() {
    scraping.value = true;

    try {
      await runScraperApi();
      await fetchProjects();
    } catch (err) {
      error.value = getErrorMessage(err);
    } finally {
      scraping.value = false;
    }
  }

  function logout() {
    localStorage.removeItem("token");
    router.push("/");
  }

  onMounted(() => {
    fetchProjects();
    fetchKeywords();
  });
</script>