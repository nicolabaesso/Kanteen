import {createApp} from 'vue'
import App from './App.vue'
import './style.css';
import 'primeicons/primeicons.css';
import MainMenu from './pages/MainMenu.vue';
import CreateCanteen from './pages/CreateCanteen.vue';
import CanteenOverview from './pages/CanteenOverview.vue';


import { createMemoryHistory, createRouter } from 'vue-router'
import PrimeVue from 'primevue/config';
//@ts-ignore
import Lara  from '@primeuix/themes/lara'
import { definePreset } from '@primevue/themes';
import AddWine from './pages/AddWine.vue';
import EditWine from "./pages/EditWine.vue";
import {createPinia} from "pinia";
import {createI18n} from "vue-i18n";

const routes = [
  { path: '/', component: MainMenu },
  { path: '/new-canteen', component: CreateCanteen },
  { path: '/canteen-detail', component: CanteenOverview},
  { path: '/add-wine', component: AddWine},
  { path: '/edit-wine', component: EditWine },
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
        secondary: {
            50: '#faf7db',
            100: '#fdedd1',
            200: '#e2df82',
            300: '#facc7b',
            400: '#f8b53d', // This is usually the main 'Action' color
            500: '#ed9b09',
            600: '#af7306',
            700: '#724a04',
            800: '#342202'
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
            },
            dark:{
                primary: {
                    color: '{secondary.400}',
                    inverseColor: '#f8b53d',
                    hoverColor: '{secondary.600}',
                    activeColor: '{secondary.800}'
                },
                highlight: {
                    background: '{secondary.50}',
                    focusBackground: '{secondary.100}',
                    color: '{secondary.700}',
                    focusColor: '{secondary.800}'
                }
            }
        }
    },
    components: {
        datatable: {
            colorScheme: {
                light: {
                    row: {
                        background: '{secondary.200}',
                        color: '{primary.600}',
                    },
                    border:{
                        color:'{primary.600}'
                    },
                    header:{
                        cell:{
                            background: '{secondary.400}',
                            color: '{primary.600}',
                        }
                    }
                },
                dark: {
                    row: {
                        background: '{primary.700}',
                        color: '{secondary.200}',
                    },
                    header:{
                        cell:{
                            background: '{primary.800}',
                            color: '{secondary.200}',
                        }
                    }
                }
            }
        },
        dialog: {
            colorScheme: {
                light: {
                    background: '{secondary.200}',
                    color: '{primary.600}',
                },
                dark: {
                    background: '{primary.700}',
                    color: '{secondary.200}',
                }
            }
        }
    }
});

const pinia=createPinia();

const i18n=createI18n({
    locale: 'en',
    fallbackLocale: 'en',
    messages: {
        it:{
            canteen:{
                available: "Cantina disponibile!",
                open:"Apri cantina",
                create:"Crea cantina",
                unavailable: "Nessuna cantina disponibile!",
                winesAvailable: "Vini presenti",
                winesNotAvailable: "Nessun vino presente nella cantina",
                addWine:"Aggiungi vino",
                closeCanteen:"Chiudi cantina"
            },
            createCanteen:{
                newCanteen:"Nuova cantina",
                canteenName:"Nome cantina",
                createCanteen:"Crea cantina",
                abortAndBackToMainMenu:"Annulla e torna alla pagina principale",
                creationInProgress:"Creazione della cantina {canteenName} in corso..",
                creationSuccess:"Cantina {canteenName} creata con successo!",
                openCanteen:"Apri cantina",
            },
            deleteCanteen:{
              warning:"Attenzione",
              continue:"Questa è un'azione irreversibile. Sicuro di voler procedere all'eliminazione?",
              deleteWine:"Elimina vino",
              abort:"Annulla"
            },
            newWine:{
              title:"Aggiungi nuovo vino",
              name:"Nome",
              type:"Tipologia",
              year:"Anno di produzione",
                rating:"Valutazione",
              available:"Disponibile in cantina?",
              quantity:"Quantità",
              save:"Salva vino",
              returnToCanteen:"Ritorna alla cantina",
                cannotSaveWine:"Impossibile salvare il vino",
                checkAndRetry:"Controllare di aver fornito i dati obbligatori (nome e tipologia) e riprovare",
                closeFailureDialog:"Chiudi"
            },
            settings:{
                theme:"Tema",
                darkTheme:"Scuro",
                lightTheme:"Chiaro",
                systemTheme:"Sistema",
                language:"Lingua",
                close:"Chiudi"
            },
            wineInfo:{
                name:"Nome",
                type:"Tipo",
                red:"Rosso",
                white:"Bianco",
                rose:"Rosè",
                year:"Anno",
                ranking:"Voto",
                available:"Disponibile",
                quantity:"Quantità"
            }
        },
        en:{
            canteen:{
                available: "Canteen available!",
                open:"Open canteen",
                create:"Create Canteen",
                unavailable: "No canteen available!",
                winesAvailable: "Wines available",
                winesNotAvailable: "No wine available in canteen",
                addWine:"Add wine",
                closeCanteen:"Close canteen"
            },
            createCanteen:{
                newCanteen:"New canteen",
                canteenName:"Canteen name",
                createCanteen:"Create canteen",
                abortAndBackToMainMenu:"Abort and return to main menu",
                creationInProgress:"Creation of canteen {canteenName} in progress..",
                creationSuccess:"Canteen {canteenName} created successfully!",
                openCanteen:"Open canteen",
            },
            deleteCanteen:{
                warning:"Warning",
                continue:"This is a irreversible action. Do you still want to delete?",
                deleteWine:"Delete wine",
                abort:"Abort"
            },
            newWine:{
                title:"Add new wine",
                name:"Name",
                type:"Type",
                year:"Year",
                rating:"Rating",
                available:"Available in canteen?",
                quantity:"Quantity",
                save:"Save wine",
                returnToCanteen:"Return to canteen",
                cannotSaveWine:"Cannot save wine",
                checkAndRetry:"Check the mandatory data (name and type), then retry",
                closeFailureDialog:"Close"
            },
            settings:{
                theme:"Theme",
                darkTheme:"Dark",
                lightTheme:"Light",
                systemTheme:"System",
                language:"Language",
                close:"Close"
            },
            wineInfo:{
                name:"Name",
                type:"Type",
                red:"Red",
                white:"White",
                rose:"Rose",
                year:"Year",
                ranking:"Ranking",
                available:"Available",
                quantity:"Quantity"
            }
        }
    }
});

createApp(App).use(router).use(pinia).use(PrimeVue,{
  theme:{
    preset: kanteenLara,
    options:{
      darkModeSelector: '.dark-mode'
    }
  }
}).use(i18n).mount('#app')
