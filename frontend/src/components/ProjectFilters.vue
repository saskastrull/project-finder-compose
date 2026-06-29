<template>
  <div class="bg-[var(--color-componentcolor)] p-4 rounded-lg shadow mb-6 flex flex-col gap-4">
    <span class="font-semibold text-[var(--color-titlecolor2)]">
      Filter by period
    </span>

    <div class="flex gap-4">
      <input
        type="date"
        v-model="localStartDate"
        class="px-4 py-2 text-[var(--color-titlecolor3)] border rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-focusring)]"
      />

      <input
        type="date"
        v-model="localEndDate"
        class="px-4 py-2 text-[var(--color-titlecolor3)] border rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-focusring)]"
      />

      <button
        @click="applyFilters"
        class="bg-[var(--color-bluebutton)] text-white px-4 py-2 rounded-lg"
      >
        Filter
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from "vue";

  // filter: sends selected date range to parent, filtering happens in parent
  const emit = defineEmits<{
    (
      e: "filter",
      filters: {
        startDate: string;
        endDate: string;
      }
    ): void;
  }>();

  // Local state for date inputs
  const localStartDate = ref("");
  const localEndDate = ref("");

  // Emits selected filters to parent when user clicks "Filter"
  function applyFilters() {
    emit("filter", {
      startDate: localStartDate.value,
      endDate: localEndDate.value,
    });
  }
</script>