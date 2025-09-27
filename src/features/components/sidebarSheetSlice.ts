import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  open: false,
};

const sidebarSheetSlice = createSlice({
  name: 'sidebarSheet',
  initialState,
  reducers: {
    openSidebarSheet: (state) => {
      state.open = true;
    },
    closeSidebarSheet: (state) => {
      state.open = false;
    },
    toggleSidebarSheet: (state) => {
      state.open = !state.open;
    },
  },
});

export const {openSidebarSheet, closeSidebarSheet, toggleSidebarSheet} = sidebarSheetSlice.actions;

export default sidebarSheetSlice.reducer;
