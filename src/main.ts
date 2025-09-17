import { createApp } from 'vue'
import App from './App.vue'
import { AntdPlugin } from './shared/plugins/antd'

const app = createApp(App);

app.use(AntdPlugin);
app.mount('#app');
