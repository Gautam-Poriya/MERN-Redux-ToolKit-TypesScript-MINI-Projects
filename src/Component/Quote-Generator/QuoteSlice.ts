import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export interface QuoteState {
  current: string | null;
  history: string[];
  loading: boolean;
}

const initialState: QuoteState = {
  current: null,
  history: [],
  loading: false,
};

export const fetchQuote = createAsyncThunk("quotes/fetch", async () => {
  const res = await axios.get("https://api.quotable.io/random");
  return res.data.content;
});

const quoteSlice = createSlice({
  name: "quotes",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuote.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchQuote.fulfilled, (state, action) => {
        state.loading = false;
        state.current = action.payload;
        state.history.unshift(action.payload);
        if (state.history.length > 10) state.history.pop();
      })
      .addCase(fetchQuote.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default quoteSlice.reducer;
