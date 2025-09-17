import type { Plugin } from "vue";
import Antd from 'ant-design-vue';

export const AntdPlugin: Plugin = (app) => app.use(Antd)