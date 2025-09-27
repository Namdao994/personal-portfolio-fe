import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  search: '',
  filters: [],
};

const projectPagesSlice = createSlice({
  name: 'projectsPage',
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },
    setFilters(state, action) {
      state.filters = action.payload;
    },
  },
});

export const {setSearch, setFilters} = projectPagesSlice.actions;

export default projectPagesSlice.reducer;
