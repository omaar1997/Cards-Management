import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import client from "../api/axiosClient";

export const fetchCategories = createAsyncThunk(
  "categories/fetch",
  async ({ limit = 25, offset = 0 } = {}, { rejectWithValue }) => {
    try {
      const res = await client.get("/categories", {
        params: { order: "name.asc", limit, offset },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);

const categoriesSlice = createSlice({
  name: "categories",
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default categoriesSlice.reducer;
