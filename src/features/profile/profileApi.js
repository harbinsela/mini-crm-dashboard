// src/features/profile/profileApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const profileApi = createApi({
  reducerPath: 'profileApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:4000/' }),
  endpoints: (builder) => ({
    getProfile: builder.query({
      query: () => 'me',
    }),
  }),
});

export const { useGetProfileQuery } = profileApi;
