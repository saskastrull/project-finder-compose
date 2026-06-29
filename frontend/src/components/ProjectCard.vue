<template>
  <div class="bg-[var(--color-componentcolor)] p-4 rounded-lg shadow">
    <p class="font-semibold text-[var(--color-titlecolor3)]">{{ project.description }}</p>

    <p class="text-sm text-[var(--color-titlecolor2)]">{{ project.location }}</p>

    <p class="text-sm text-[var(--color-titlecolor3)]"> Start: {{ project.startDate }} </p>

    <p class="text-sm text-[var(--color-titlecolor3)]"> End: {{ project.endDate }}</p>

    <p class="text-sm text-[var(--color-titlecolor3)]">Deadline: {{ project.deadline }}</p>

    <p class="text-sm text-[var(--color-titlecolor3)]">Hours: {{ project.hours }}</p>

    <p class="text-sm text-[var(--color-titlecolor3)]">
      Origin:
      <a
        :href="project.url"
        target="_blank"
        class="text-blue-600 underline"
      >
        {{ project.origin }}
      </a>
    </p>

  </div>
</template>

<script setup lang="ts">
  import type { Project } from "../types/project";

  // project: single project object to display
  defineProps<{
    project: Project;
  }>();
</script>
