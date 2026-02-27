import {createApp} from 'vue'
import App from './App.vue'
import './style.css';
import MainMenu from './components/MainMenu.vue';
import CreateCanteen from './components/CreateCanteen.vue';


import { createMemoryHistory, createRouter } from 'vue-router'
import PrimeVue from 'primevue/config';
//@ts-ignore
import Lara  from '@primeuix/themes/lara'
import { definePreset } from '@primevue/themes';

const routes = [
  { path: '/', component: MainMenu },
  { path: '/new-canteen', component: CreateCanteen },
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

const kanteenLara = definePreset(Lara,{
  semantic: {
        primary: {
            50: '#fadbe9',
            100: '#f3afcd',
            200: '#ed82b1',
            300: '#e65695',
            400: '#df2a79', // This is usually the main 'Action' color
            500: '#ba1c61',
            600: '#8e154a',
            700: '#620e33',
            800: '#35081c'
        },
        colorScheme: {
            light: {
                primary: {
                    color: '{primary.600}',
                    inverseColor: '#f8b53d',
                    hoverColor: '{primary.300}',
                    activeColor: '{primary.800}'
                },
                highlight: {
                    background: '{primary.50}',
                    focusBackground: '{primary.100}',
                    color: '{primary.700}',
                    focusColor: '{primary.800}'
                }
            }
        }
    }
});

createApp(App).use(router).use(PrimeVue,{
  theme:{
    preset: kanteenLara,
    options:{
      darkModeSelector: '.my-app-dark'
    }
  }
}).mount('#app')
