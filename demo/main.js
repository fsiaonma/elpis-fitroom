/**
 * 静态演示版入口（GitHub Pages）。
 * 没有后端：先把录制好的数据挂到 window.__FITROOM_DEMO__，页面里的 api.js 会改为读它。
 */
import { createApp } from 'vue';
import { createDemoBackend } from './mock.js';
import bootstrap from './data/bootstrap.json';
import scenarios from './data/scenarios.json';
import Fitroom from '../app/pages/fitroom/fitroom.vue';

window.__FITROOM_DEMO__ = createDemoBackend(bootstrap, scenarios);
createApp(Fitroom).mount('#root');
