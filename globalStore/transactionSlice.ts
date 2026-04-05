import { v4 as uuidv4 } from "uuid";

import { TransactionInput } from "@/schema";
import { ActiveFiltersType, UserRole } from "@/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { applyFilters, loadFromStorage } from "./helperFtn";


interface userData {
  role: UserRole;
  isFormOpen: boolean;
  isEditFormOpen: boolean;
  transaction: (TransactionInput & { id: string })[];

  filteredTransaction: (TransactionInput & { id: string })[];
  activeFilters: ActiveFiltersType;
}

const initialState: userData = {
  role: "viewer",
  isFormOpen: false,
  isEditFormOpen: false,
  transaction: loadFromStorage(),
  filteredTransaction: loadFromStorage(),
  activeFilters: {
    search: "",
    categories: [],
    types: [],
    statuses: [],
    startDate: "",
    endDate: ""
  }
};

export const transactionSlice = createSlice({
  name: "transaction",
  initialState,
  reducers: {
    changeRole: (state, action: PayloadAction<UserRole>) => {
      const newRole = action.payload;
      state.role = newRole;
    },
    toggleForm: (state) => {
      state.isFormOpen = !state.isFormOpen;
    },
    setTransaction: (state, action: PayloadAction<TransactionInput>) => {
      const newTransaction = { ...action.payload, id: uuidv4() };
      state.transaction.push(newTransaction);
      state.filteredTransaction = [...state.transaction];
      localStorage.setItem("user", JSON.stringify(state.transaction));
    },
    setUpdateTransaction: (
      state,
      action: PayloadAction<TransactionInput & { id: string }>
    ) => {
      state.transaction = state.transaction.map((t) =>
        t.id === action.payload.id ? { ...action.payload } : t
      );
      state.filteredTransaction = [...state.transaction];
      localStorage.setItem("user", JSON.stringify(state.transaction));
    },
    EditFormModal: (state) => {
      state.isEditFormOpen = !state.isEditFormOpen;
    },
    deleteFtn: (state, action: PayloadAction<{ id: string }>) => {
      state.transaction = state.transaction.filter(
        (t) => t.id !== action.payload.id
      );
      state.filteredTransaction = [...state.transaction];
      localStorage.setItem("user", JSON.stringify(state.transaction));
    },

    SearchFtn: (state, action: PayloadAction<{ search: string }>) => {
      state.activeFilters.search = action.payload.search;
      state.filteredTransaction = applyFilters(
        state.transaction,
        state.activeFilters
      );
    },

    filterByCategoryFtn: (
      state,
      action: PayloadAction<{ category: string[] }>
    ) => {
      state.activeFilters.categories = action.payload.category;
      state.filteredTransaction = applyFilters(
        state.transaction,
        state.activeFilters
      );
    },

    filterByTypeFtn: (state, action: PayloadAction<{ type: string[] }>) => {
      state.activeFilters.types = action.payload.type;
      state.filteredTransaction = applyFilters(
        state.transaction,
        state.activeFilters
      );
    },

    statusFtn: (state, action: PayloadAction<{ status: string[] }>) => {
      state.activeFilters.statuses = action.payload.status;
      state.filteredTransaction = applyFilters(
        state.transaction,
        state.activeFilters
      );
    },

    filterByDateFtn: (
      state,
      action: PayloadAction<{ startDate: string; endDate: string }>
    ) => {
      state.activeFilters.startDate = action.payload.startDate;
      state.activeFilters.endDate = action.payload.endDate;
      state.filteredTransaction = applyFilters(
        state.transaction,
        state.activeFilters
      );
    },

    resetFiltersFtn: (state) => {
      state.activeFilters = {
        search: "",
        categories: [],
        types: [],
        statuses: [],
        startDate: "",
        endDate: ""
      };
      state.filteredTransaction = [...state.transaction];
    },
    clearAllData: (state) => {
      // return localStorage.clear(), initialState;
      // localStorage.clear();
      // return initialState;

      if (typeof window !== "undefined") {
        localStorage.removeItem("user"); 
      }
      state.transaction = [];
      state.filteredTransaction = [];
      state.activeFilters = {
        search: "",
        categories: [],
        types: [],
        statuses: [],
        startDate: "",
        endDate: ""
      };
    }
  }
});

export const {
  changeRole,
  toggleForm,
  setTransaction,
  EditFormModal,
  setUpdateTransaction,
  deleteFtn,
  filterByDateFtn,
  SearchFtn,
  filterByCategoryFtn,
  filterByTypeFtn,
  statusFtn,
  resetFiltersFtn,
  clearAllData
} = transactionSlice.actions;

export default transactionSlice.reducer;
