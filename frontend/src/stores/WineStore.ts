import { defineStore } from 'pinia';
import {Wine} from "../../bindings/kanteen/models";

export const useWineEditStore = defineStore('editWine', {
  state: () => ({
    wineToEdit: undefined as Wine | undefined
  }),
  getters: {
    getWine: (state) => state.wineToEdit,
  }
});