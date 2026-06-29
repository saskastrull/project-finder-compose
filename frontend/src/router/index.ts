import { createRouter, createWebHistory } from "vue-router";
import Login from "../views/Login.vue";
import Projects from "../views/Projects.vue";

// Defines application routes and maps URLs to Vue components
const routes = [
  { path: "/", component: Login },
  { path: "/projects", component: Projects },
];

// Creates Vue Router instance using browser history (no # in URL)
const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;