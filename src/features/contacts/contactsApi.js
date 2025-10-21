// src/features/contacts/contactsApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const contactsApi = createApi({
  reducerPath: 'contactsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:4000/',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token'); // grab the JWT
      if (token) {
        headers.set('Authorization', `Bearer ${token}`); // send it with every request
      }
      return headers;
    },
  }),
  tagTypes: ['Contacts'],
  endpoints: (builder) => ({
    getContacts: builder.query({
      query: () => 'contacts',
    }),
    addContact: builder.mutation({
      query: (newContact) => ({
        url: 'contacts',
        method: 'POST',
        body: newContact,
      }),
      async onQueryStarted(newContact, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          contactsApi.util.updateQueryData('getContacts', undefined, (draft) => {
            draft.push({ ...newContact, id: 'temp-' + Date.now() });
          })
        );
        try {
          const { data: addedContact } = await queryFulfilled;
          dispatch(
            contactsApi.util.updateQueryData('getContacts', undefined, (draft) => {
              const index = draft.findIndex(c => c.id.startsWith('temp-'));
              if (index !== -1) draft[index] = addedContact;
            })
          );
        } catch {
          patchResult.undo();
        }
      },
    }),
    updateContact: builder.mutation({
      query: ({ id, ...rest }) => ({
        url: `contacts/${id}`,
        method: 'PUT',
        body: rest,
      }),
      async onQueryStarted({ id, ...rest }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          contactsApi.util.updateQueryData('getContacts', undefined, (draft) => {
            const index = draft.findIndex(c => c.id === id);
            if (index !== -1) draft[index] = { id, ...rest };
          })
        );
        try {
          const { data: updatedContact } = await queryFulfilled;
          dispatch(
            contactsApi.util.updateQueryData('getContacts', undefined, (draft) => {
              const index = draft.findIndex(c => c.id === id);
              if (index !== -1) draft[index] = updatedContact;
            })
          );
        } catch {
          patchResult.undo();
        }
      },
    }),
    deleteContact: builder.mutation({
      query: (id) => ({
        url: `contacts/${id}`,
        method: 'DELETE',
      }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          contactsApi.util.updateQueryData('getContacts', undefined, (draft) => {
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
  useGetContactsQuery,
  useAddContactMutation,
  useUpdateContactMutation,
  useDeleteContactMutation,
} = contactsApi;
