<template>
  <div class="min-h-screen flex items-center justify-center bg-[var(--color-backgroundcolor)] font-sans">
    <div class="bg-[var(--color-componentcolor)] p-8 rounded-2xl shadow-md w-full max-w-md">
      
      <h2 class="text-3xl font-bold text-[var(--color-titlecolor)] text-center mb-6">
        Login
      </h2>

      <form @submit.prevent="login" class="space-y-4">
        <input
          v-model="username"
          placeholder="Username"
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-focusring)]"
        />

        <input
          v-model="password"
          type="password"
          placeholder="Password"
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-focusring)]"
        />

        <button
          type="submit"
          class="w-full bg-[var(--color-bluebutton)] text-white py-2 rounded-lg hover:bg-[var(--color-bluebuttonhover)] transition"
        >
          Login
        </button>
      </form>

      <p v-if="error" class="text-red-400 text-center mt-4">
        {{ error }}
      </p>

    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from "vue";
  import api from "../services/api";
  import { getErrorMessage } from "../services/errorHandler";
  import { useRouter } from "vue-router";

  // Reactive state for form inputs and error message
  const username = ref("");
  const password = ref("");
  const error = ref("");

  // Vue Router instance for navigation
  const router = useRouter();

  // Sends credentials to backend
  // Stores JWT token in localStorage
  // Redirects to the project page on success
  // Displays error message on login failure
  async function login(): Promise<void> {
    try {
      localStorage.removeItem("token");

      const res = await api.post("/api/auth/login", {
        username: username.value,
        password: password.value,
      });

      localStorage.setItem("token", res.data.token);

      router.push("/projects");

    } catch (err: unknown) {
      error.value = getErrorMessage(err);
    }
  }
</script>