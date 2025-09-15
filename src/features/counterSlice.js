import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: Number(localStorage.getItem("counter")) || 0,
  history: JSON.parse(localStorage.getItem("history")) || [],
};

const save = (state) => {
  localStorage.setItem("counter", String(state.value));
  localStorage.setItem("history", JSON.stringify(state.history));
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state, action) => {
      const step = typeof action.payload === "number" ? action.payload : 1;
      state.value += step;
      state.history.push(state.value);
      save(state);
    },
    decrement: (state, action) => {
      const step = typeof action.payload === "number" ? action.payload : 1;
      state.value -= step;
      state.history.push(state.value);
      save(state);
    },
    reset: (state) => {
      state.value = 0;
      state.history.push(0);
      save(state);
    },
    clearHistory: (state) => {
      state.history = [];
      localStorage.setItem("history", JSON.stringify([]));
    },
  },
});

export const { increment, decrement, reset, clearHistory } = counterSlice.actions;
export default counterSlice.reducer;
