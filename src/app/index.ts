import { createApp } from "vue";

import App from "./App.vue";
import { GlobalPlugins } from "./providers";

export const app = createApp(App).use(GlobalPlugins);
