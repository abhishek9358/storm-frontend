import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sidebarOpen: true,
  currentProject: localStorage.getItem('currentProject') || null
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload;
    },
    setCurrentProject: (state, action) => {
      state.currentProject = action.payload;
      localStorage.setItem('currentProject', action.payload);
    }
  }
});

export const { toggleSidebar, setSidebarOpen, setCurrentProject } = uiSlice.actions;
export default uiSlice.reducer;
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sidebarOpen: true,
  currentProject: localStorage.getItem('currentProject') || null
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload;
    },
    setCurrentProject: (state, action) => {
      state.currentProject = action.payload;
      localStorage.setItem('currentProject', action.payload);
    }
  }
});

export const { toggleSidebar, setSidebarOpen, setCurrentProject } = uiSlice.actions;
export default uiSlice.reducer;
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sidebarOpen: true,
  currentProject: localStorage.getItem('currentProject') || null
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload;
    },
    setCurrentProject: (state, action) => {
      state.currentProject = action.payload;
      localStorage.setItem('currentProject', action.payload);
    }
  }
});

export const { toggleSidebar, setSidebarOpen, setCurrentProject } = uiSlice.actions;
export default uiSlice.reducer;
