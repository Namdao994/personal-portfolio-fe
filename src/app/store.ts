import {combineReducers, configureStore} from '@reduxjs/toolkit';
import {persistReducer, persistStore} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import languageReducer from '@/features/languageSlice';
import portfolioFileReducer from '@/features/portfolioFileSlice';
import projectsPageReducer from '@/features/pages/projectsPageSlice';
import sidebarSheetReducer from '@/features/components/sidebarSheetSlice';
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['language', 'portfolioFile'], // chỉ persist slice language
};
const rootReducer = combineReducers({
  language: languageReducer,
  portfolioFile: portfolioFileReducer,
  projectsPage: projectsPageReducer,
  sidebarSheet: sidebarSheetReducer,
});
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // cần cho redux-persist
    }),
});

export const persistor = persistStore(store);

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof rootReducer>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
