import Antd from 'ant-design-vue';

import { pinia } from "./store";

import type { Plugin } from "vue";

export const GlobalPlugins: Plugin = (app) =>
  app.use(pinia).use(Antd);
