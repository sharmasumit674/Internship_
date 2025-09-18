import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,   
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    createAccount: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    login: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
   
  },
});

export const { createAccount, login, logout } = authSlice.actions;
export default authSlice.reducer;
