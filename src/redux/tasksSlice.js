import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import client from "../api/axiosClient";

export const fetchTasks = createAsyncThunk(
  "tasks/fetch",
  async (opts = {}, { rejectWithValue }) => {
    try {
        
      const params = { order: "created_at.desc" };
      if (opts.limit) params.limit = opts.limit;
      if (opts.offset) params.offset = opts.offset;
      if (opts.category_id) params.category_id = `eq.${opts.category_id}`;
      if (opts.completed !== undefined)
        params.completed = `eq.${opts.completed}`;
      if (opts.priority) params.priority = `eq.${opts.priority}`;

      const qs = [];
      qs.push("order=created_at.desc");
      if (opts.limit) qs.push(`limit=${opts.limit}`);
      if (opts.offset) qs.push(`offset=${opts.offset}`);
      if (opts.category_id) qs.push(`category_id=eq.${opts.category_id}`);
      if (opts.completed !== undefined)
        qs.push(`completed=eq.${opts.completed}`);
      if (opts.priority) qs.push(`priority=eq.${opts.priority}`);

      const url = `/tasks?${qs.join("&")}`;
      const res = await client.get(url);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);

export const getTaskById = createAsyncThunk(
  "tasks/getById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await client.get(`/tasks?id=eq.${id}`);
      return res.data?.[0] || null;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);

export const createTask = createAsyncThunk(
  "tasks/create",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await client.post("/tasks", payload);
      return res.data?.[0];
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);

export const updateTask = createAsyncThunk(
  "tasks/update",
  async ({ id, patch }, { rejectWithValue }) => {
    try {
      const res = await client.patch(`/tasks?id=eq.${id}`, patch);
      return res.data?.[0];
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);

export const deleteTask = createAsyncThunk(
  "tasks/delete",
  async (id, { rejectWithValue }) => {
    try {
      await client.delete(`/tasks?id=eq.${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);

const slice = createSlice({
  name: "tasks",
  initialState: { items: [], loading: false, error: null, activeTask: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(fetchTasks.fulfilled, (s, a) => {
        s.loading = false;
        s.items = a.payload;
      })
      .addCase(fetchTasks.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })

      .addCase(getTaskById.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(getTaskById.fulfilled, (s, a) => {
        s.loading = false;
        s.activeTask = a.payload;
      })
      .addCase(getTaskById.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })

      .addCase(createTask.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(createTask.fulfilled, (s, a) => {
        s.loading = false;
        s.items.unshift(a.payload);
      })
      .addCase(createTask.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })

      .addCase(updateTask.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(updateTask.fulfilled, (s, a) => {
        s.loading = false;
        s.items = s.items.map((it) =>
          it.id === a.payload.id ? a.payload : it
        );
        if (s.activeTask?.id === a.payload.id) s.activeTask = a.payload;
      })
      .addCase(updateTask.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })

      .addCase(deleteTask.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(deleteTask.fulfilled, (s, a) => {
        s.loading = false;
        s.items = s.items.filter((it) => it.id !== a.payload);
        if (s.activeTask?.id === a.payload) s.activeTask = null;
      })
      .addCase(deleteTask.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      });
  },
});

export default slice.reducer;
