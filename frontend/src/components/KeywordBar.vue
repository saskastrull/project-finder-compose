<template>
  <div class="bg-[var(--color-componentcolor)] p-4 rounded-lg shadow mb-6">

    <div class="flex items-center flex-wrap gap-2 mb-4 min-h-[42px]">
      <span class="font-semibold text-[var(--color-titlecolor2)]">Registered keywords:</span>

      <span
        v-for="keyword in keywords"
        :key="keyword.keywordId"
        class="bg-[var(--color-tagcolor)] px-3 py-1 text-[var(--color-titlecolor3)] rounded-full flex items-center gap-2"
      >
        {{ keyword.keyword }}

        <button
          @click="emit('delete-keyword', keyword.keyword)"
          class="text-red-400 font-bold"
        >
          ×
        </button>
      </span>
    </div>

    <div class="flex gap-2 mb-4">
      <input
        v-model="localKeyword"
        placeholder="New keyword"
        class="w-full px-4 py-2 text-[var(--color-titlecolor3)] border rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-focusring)]"
      />

      <button
        @click="submitKeyword"
        class="bg-[var(--color-greenbutton)] text-white px-4 py-2 rounded-lg"
      >
        Add
      </button>

      <button
        @click="emit('clear-keywords')"
        class="bg-[var(--color-redbutton)] text-white px-4 py-2 rounded-lg"
      >
        Clear
      </button>
    </div>

    <div class="flex items-center gap-3">
      <button
        @click="emit('run-scraper')"
        :disabled="scraping"
        class="bg-[var(--color-bluebutton)] text-white px-4 py-2 rounded-lg disabled:opacity-50"
      >
        Run
      </button>

      <div
        v-if="scraping"
        class="w-5 h-5 border-2 border-gray-300 border-t-indigo-600 rounded-full animate-spin"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from "vue";
  import type { Keyword } from "../types/keyword";

  // keywords: list of current keywords from parent
  // scraping: indicates if the scraper is currently running
  defineProps<{
    keywords: Keyword[];
    scraping: boolean;
  }>();

  // add-keyword: sends new keyword to parent
  // delete-keyword: requests removal of a keyword
  // clear-keywords: requests clearing all keywords
  // run-scraper: triggers scraping process
  const emit = defineEmits<{
    (e: "add-keyword", keyword: string): void;
    (e: "delete-keyword", keyword: string): void;
    (e: "clear-keywords"): void;
    (e: "run-scraper"): void;
  }>();

  // Local + reactive state for input field
  const localKeyword = ref("");

  // Handles adding a new keyword
  // Emits event to parent and then resets input field
  function submitKeyword() {
    if (!localKeyword.value) return;

    emit("add-keyword", localKeyword.value);
    localKeyword.value = "";
  }
</script>