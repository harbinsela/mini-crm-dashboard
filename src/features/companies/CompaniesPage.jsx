// src/features/companies/CompaniesPage.jsx
import React, { useState } from 'react';
import { Table, Spin, Button, Space, Popconfirm, message } from 'antd';
import {
  useGetCompaniesQuery,
  useAddCompanyMutation,
  useUpdateCompanyMutation,
  useDeleteCompanyMutation
} from './companiesApi';
import CompanyForm from './CompanyForm';

const CompaniesPage = () => {
  const { data: companies, isLoading, isError } = useGetCompaniesQuery();
  const [addCompany] = useAddCompanyMutation();
  const [updateCompany] = useUpdateCompanyMutation();
  const [deleteCompany] = useDeleteCompanyMutation();

  const [modalVisible, setModalVisible] = useState(false);
  const [editingCompany, setEditingCompany] = useState(null);

  const openModal = (company = null) => {
    setEditingCompany(company);
    setModalVisible(true);
  };

  const handleSubmit = async (values) => {
    try {
      if (editingCompany) {
        await updateCompany({ id: editingCompany.id, ...values }).unwrap();
        message.success('Company updated!');
      } else {
        await addCompany(values).unwrap(); // single POST request only
        message.success('Company added!');
      }
      setModalVisible(false);
      setEditingCompany(null);
    } catch {
      message.error('Operation failed!');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteCompany(id).unwrap();
      message.success('Company deleted!');
    } catch {
      message.error('Delete failed!');
    }
  };

  if (isLoading) return <Spin />;
  if (isError) return <p>Error loading companies.</p>;

  const columns = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Industry', dataIndex: 'industry' },
    { title: 'Size', dataIndex: 'size' },
    { title: 'Website', dataIndex: 'website', render: (text) => <a href={text} target="_blank">{text}</a> },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button onClick={() => openModal(record)}>Edit</Button>
          <Popconfirm
            title="Are you sure delete this company?"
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
      <h2>Companies</h2>
      <Button type="primary" style={{ marginBottom: 16 }} onClick={() => openModal()}>
        Add Company
      </Button>
      <Table
        dataSource={companies}
        columns={columns}
        rowKey="id"
        pagination={false}
      />
      <CompanyForm
        visible={modalVisible}
        onCancel={() => { setModalVisible(false); setEditingCompany(null); }}
        onSubmit={handleSubmit}
        initialValues={editingCompany}
      />
    </div>
  );
};

export default CompaniesPage;
