// src/features/contacts/ContactsPage.jsx
import React, { useState } from 'react';
import { Table, Spin, Button, Space, Popconfirm, message } from 'antd';
import {
  useGetContactsQuery,
  useAddContactMutation,
  useUpdateContactMutation,
  useDeleteContactMutation
} from './contactsApi';
import { useGetCompaniesQuery } from '../companies/companiesApi';
import ContactForm from './ContactForm';

const ContactsPage = () => {
  const { data: contacts, isLoading, isError } = useGetContactsQuery();
  const { data: companies = [] } = useGetCompaniesQuery();
  const [addContact] = useAddContactMutation();
  const [updateContact] = useUpdateContactMutation();
  const [deleteContact] = useDeleteContactMutation();

  const [modalVisible, setModalVisible] = useState(false);
  const [editingContact, setEditingContact] = useState(null);

  const openModal = (contact = null) => {
    setEditingContact(contact);
    setModalVisible(true);
  };

  const handleSubmit = async (values) => {
    try {
      if (editingContact) {
        await updateContact({ id: editingContact.id, ...values }).unwrap();
        message.success('Contact updated!');
      } else {
        await addContact(values).unwrap();
        message.success('Contact added!');
      }
      setModalVisible(false);
      setEditingContact(null);
    } catch {
      message.error('Operation failed!');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteContact(id).unwrap();
      message.success('Contact deleted!');
    } catch {
      message.error('Delete failed!');
    }
  };

  if (isLoading) return <Spin />;
  if (isError) return <p>Error loading contacts.</p>;

  const columns = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Email', dataIndex: 'email' },
    { title: 'Phone', dataIndex: 'phone' },
    {
      title: 'Company',
      dataIndex: 'companyId',
      render: (companyId) => companies.find((c) => c.id === companyId)?.name || '—'
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button onClick={() => openModal(record)}>Edit</Button>
          <Popconfirm
            title="Are you sure delete this contact?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button danger>Delete</Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div style={{ padding: 24 }}>
      <h2>Contacts</h2>
      <Button type="primary" style={{ marginBottom: 16 }} onClick={() => openModal()}>
        Add Contact
      </Button>
      <Table
        dataSource={contacts}
        columns={columns}
        rowKey="id"
        pagination={false}
      />
      <ContactForm
        visible={modalVisible}
        onCancel={() => { setModalVisible(false); setEditingContact(null); }}
        onSubmit={handleSubmit}
        initialValues={editingContact}
      />
    </div>
  );
};

export default ContactsPage;
