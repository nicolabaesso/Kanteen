import { defineStore } from 'pinia';
import { main } from "../../wailsjs/go/models";
import {Wine} from "../types/wine.type";

export const useWineEditStore = defineStore('editWine', {
  state: () => ({
    wineToEdit: undefined as Wine | undefined
  }),
  getters: {
    getWine: (state) => state.wineToEdit,
  }
});