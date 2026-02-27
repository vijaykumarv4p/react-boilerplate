import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { RootState } from "@/app/store";
import { usersApi } from "@/features/users/usersApi";
import type { User } from "@/types/user";

type UsersState = {
  data: User[];
  isLoading: boolean;
  error: string | null;
};

const initialState: UsersState = {
  data: [],
  isLoading: false,
  error: null,
};

export const fetchUsers = createAsyncThunk("users/fetchUsers", async (_, thunkAPI) => {
  try {
    return await usersApi.getUsers();
  } catch {
    return thunkAPI.rejectWithValue("Failed to fetch users");
  }
});

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) ?? "Something went wrong";
      });
  },
});

export const selectUsers = (state: RootState) => state.users.data;
export const selectUsersLoading = (state: RootState) => state.users.isLoading;
export const selectUsersError = (state: RootState) => state.users.error;
export default usersSlice.reducer;
