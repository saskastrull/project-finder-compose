import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import './style.css'

// Entry point of application
// Creates Vue app instance using root component
createApp(App)
  .use(router) // Registers router globally
  .mount("#app"); // Mounts app to DOM element with id="app"