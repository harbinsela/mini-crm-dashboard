// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice.js';
import { authApi } from '../features/auth/authApi.js';
import { contactsApi } from '../features/contacts/contactsApi.js';
import { companiesApi } from '../features/companies/companiesApi.js';
import { profileApi } from '../features/profile/profileApi.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [contactsApi.reducerPath]: contactsApi.reducer,
    [companiesApi.reducerPath]: companiesApi.reducer,
    [profileApi.reducerPath]: profileApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      contactsApi.middleware,
      companiesApi.middleware,
      profileApi.middleware
    ),
});
