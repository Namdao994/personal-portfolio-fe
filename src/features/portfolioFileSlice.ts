import {personalInfoFiles} from '@/utils/portfolioFiles';
import type {PortfolioFile} from '@/utils/types';
import {createSlice} from '@reduxjs/toolkit';

export type PortfolioFileState = {
  file: PortfolioFile | null;
  activeFiles: PortfolioFile[];
};

//Đặt ban đầu để phục vụ cho việc show cho nhà tuyển dụng xem luôn

const bioFile = {
  title: personalInfoFiles.bio.title,
  viewer: personalInfoFiles.bio.viewer,
  preview: personalInfoFiles.bio.preview,
};

const initialState: PortfolioFileState = {
  file: bioFile,
  activeFiles: [bioFile],
};

const portfolioFileSlice = createSlice({
  name: 'portfolioFile',
  initialState,
  reducers: {
    setActiveFile: (state, action) => {
      state.file = action.payload;
    },
    addActiveFileToTab: (state, action) => {
      state.activeFiles.push(action.payload);
    },
    removeActiveFileFromTab: (state, action) => {
      const modifiedActiveFiles = state.activeFiles.filter(
        (item) => item.title.toLowerCase() !== action.payload.toLowerCase()
      );

      state.activeFiles = modifiedActiveFiles;
      //Nếu đang active mà không phải cái file định xóa thì giữ nguyên cái active file
      if(state.file?.title.toLowerCase() === action.payload.toLowerCase()) {
          //Nếu không có cái nào trong mảng thì cho về activeFile rỗng
          state.file = modifiedActiveFiles[modifiedActiveFiles.length - 1] || null;
        }
    },
  },
});

export const {setActiveFile, addActiveFileToTab, removeActiveFileFromTab} = portfolioFileSlice.actions;

export default portfolioFileSlice.reducer;
