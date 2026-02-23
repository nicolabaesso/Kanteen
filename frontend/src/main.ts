import {createApp} from 'vue'
import App from './App.vue'
import './style.css';
import MainMenu from './components/MainMenu.vue';
import CreateCanteen from './components/CreateCanteen.vue';


import { createMemoryHistory, createRouter } from 'vue-router'


const routes = [
  { path: '/', component: MainMenu },
  { path: '/new-canteen', component: CreateCanteen },
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})
createApp(App).use(router).mount('#app')
