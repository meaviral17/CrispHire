import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web
import sessionReducer from './slices/sessionSlice';
import candidatesReducer from './slices/candidatesSlice';

const rootReducer = combineReducers({
  session: sessionReducer,
  candidates: candidatesReducer,
});

const persistConfig = {
  key: 'crisphire-root',
  storage,
  whitelist: ['session', 'candidates'], // persist both session + candidates
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // suppress redux-persist warnings
    }),
});

export const persistor = persistStore(store);

// RootState + AppDispatch types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
