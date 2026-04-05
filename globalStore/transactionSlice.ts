import { v4 as uuidv4 } from "uuid";

import { TransactionInput } from "@/schema";
import { UserRole } from "@/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface userData {
  role: UserRole;
  isFormOpen: boolean;
  isEditFormOpen: boolean;
  allTransactions: (TransactionInput & { id: string })[];
  transaction: (TransactionInput & { id: string })[];

}

const initialState: userData = {
  role: "viewer",
  isFormOpen: false,
  isEditFormOpen: false,
  allTransactions: [],
  transaction: []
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
      state.allTransactions.push(newTransaction);
      state.transaction.push(newTransaction);
    },
    setUpdateTransaction: (
      state,
      action: PayloadAction<TransactionInput & { id: string }>
    ) => {
      state.allTransactions = state.allTransactions.map((transact) =>
        transact.id === action.payload.id ? { ...action.payload } : transact
      );
      state.transaction = state.transaction.map((transact) =>
        transact.id === action.payload.id ? { ...action.payload } : transact
      );
    },

    EditFormModal: (state) => {
      state.isEditFormOpen = !state.isEditFormOpen;
    },
    deleteFtn: (state, action: PayloadAction<{ id: string }>) => {
      state.allTransactions = state.allTransactions.filter(
        (transact) => transact.id !== action.payload.id
      );
      state.transaction = state.transaction.filter(
        (transact) => transact.id !== action.payload.id
      );
    },
    filterByDateFtn: (
      state,
      action: PayloadAction<{ startDate: string; endDate: string }>
    ) => {
      const { startDate, endDate } = action.payload;
      if (!startDate || !endDate) return;

      const start = new Date(`${startDate}T00:00:00`);
      const end = new Date(`${endDate}T23:59:59.999`);
      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return;

      state.transaction = state.allTransactions.filter((obj) => {
        const date = new Date(obj.date);
        if (Number.isNaN(date.getTime())) return false;
        return date >= start && date <= end;
      });
    },
    SearchFtn: (state, action: PayloadAction<{ search: string }>) => {
      const search = action.payload.search.trim().toLowerCase();
      if (!search) {
        state.transaction = [...state.allTransactions];
        return;
      }

      state.transaction = state.allTransactions.filter((obj) => {
        const descriptionSearch = obj.description
          .toLowerCase()
          .includes(search);

        return descriptionSearch;
      });
    },
    filterByCategoryFtn: (
      state,
      action: PayloadAction<{ category: string[] }>
    ) => {
      const category = action.payload.category;
      console.log(category, "kattty");
      if (category.length === 0) {
        state.transaction = [...state.allTransactions];
        return;
      }

      state.transaction = state.allTransactions.filter((obj) => {
        return category.includes(obj.category);
      });
    },
    filterByTypeFtn: (state, action: PayloadAction<{ type: string[] }>) => {
      const type = action.payload.type;
      console.log(type, "typetty");
      if (type.length === 0) {
        state.transaction = [...state.allTransactions];
        return;
      }

      state.transaction = state.allTransactions.filter((obj) => {
        return type.includes(obj.type);
      });
    },
    statusFtn: (state, action: PayloadAction<{ status: string[] }>) => {
      const status = action.payload.status;
      console.log(status, "status");
      if (status.length === 0) {
        state.transaction = [...state.allTransactions];
        return;
      }

      state.transaction = state.allTransactions.filter((obj) => {
        return status.includes(obj.status);
      });
    },
    resetFiltersFtn: (state) => {
      state.transaction = [...state.allTransactions];
    },
  clearAllData: () =>{
    return initialState;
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
