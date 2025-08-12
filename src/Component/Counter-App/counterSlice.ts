import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type HistoryEntry = {
  id: string;
  value: number;
  action: "increment" | "decrement" | "set";
  timestamp: string;
};

export type CounterSlice = {
  value: number;
  history: HistoryEntry[];
};

const initialState: CounterSlice = { value: 0, history: [] };

function newISO() {
  return new Date().toISOString();
}

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment(state) {
      state.value += 1;
      state.history.unshift({
        id: Math.random().toString(36).slice(2),
        value: state.value,
        action: "increment",
        timestamp: newISO(),
      });
      if (state.history.length > 50) state.history.pop();
    },
    decrement(state) {
      state.value -= 1;
      state.history.unshift({
        id: Math.random().toString(36).slice(2),
        value: state.value,
        action: "decrement",
        timestamp: newISO(),
      });
      if (state.history.length > 50) state.history.pop();
    },

    setValue(state, action: PayloadAction<number>) {
      state.value = action.payload;
      state.history.unshift({
        id: Math.random().toString(36).slice(2),
        value: state.value,
        action: "set",
        timestamp: newISO(),
      });
      if (state.history.length > 50) state.history.pop();
    },
    clearHistory(state) {
      state.history = [];
    },
  },
});

export const { increment, decrement, setValue, clearHistory } =
  counterSlice.actions;
export default counterSlice.reducer;
