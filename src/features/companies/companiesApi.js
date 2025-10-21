// src/features/companies/companiesApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const companiesApi = createApi({
  reducerPath: 'companiesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:4000/',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token'); // grab JWT
      if (token) {
        headers.set('Authorization', `Bearer ${token}`); // attach it to all requests
      }
      return headers;
    },
  }),
  tagTypes: ['Companies'],
  endpoints: (builder) => ({
    getCompanies: builder.query({
      query: () => 'companies',
    }),
    addCompany: builder.mutation({
      query: (newCompany) => ({
        url: 'companies',
        method: 'POST',
        body: newCompany,
      }),
      async onQueryStarted(newCompany, { dispatch, queryFulfilled }) {
        const tempId = 'temp-' + Date.now().toString();
        const patchResult = dispatch(
          companiesApi.util.updateQueryData('getCompanies', undefined, (draft) => {
            draft.push({ ...newCompany, id: tempId });
          })
        );

        try {
          const { data } = await queryFulfilled;
          dispatch(
            companiesApi.util.updateQueryData('getCompanies', undefined, (draft) => {
              const index = draft.findIndex(c => c.id === tempId);
              if (index !== -1) draft[index] = data;
            })
          );
        } catch {
          patchResult.undo();
        }
      },
    }),
    updateCompany: builder.mutation({
      query: ({ id, ...rest }) => ({
        url: `companies/${id}`,
        method: 'PUT',
        body: rest,
      }),
      async onQueryStarted({ id, ...rest }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          companiesApi.util.updateQueryData('getCompanies', undefined, (draft) => {
            const index = draft.findIndex(c => c.id === id);
            if (index !== -1) draft[index] = { id, ...rest };
          })
        );
        try {
          const { data: updatedCompany } = await queryFulfilled;
          dispatch(
            companiesApi.util.updateQueryData('getCompanies', undefined, (draft) => {
              const index = draft.findIndex(c => c.id === id);
              if (index !== -1) draft[index] = updatedCompany;
            })
          );
        } catch {
          patchResult.undo();
        }
      },
    }),
    deleteCompany: builder.mutation({
      query: (id) => ({
        url: `companies/${id}`,
        method: 'DELETE',
      }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          companiesApi.util.updateQueryData('getCompanies', undefined, (draft) => {
            const index = draft.findIndex(c => c.id === id);
            if (index !== -1) draft.splice(index, 1);
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),
  }),
});

export const {
  useGetCompaniesQuery,
  useAddCompanyMutation,
  useUpdateCompanyMutation,
  useDeleteCompanyMutation,
} = companiesApi;
