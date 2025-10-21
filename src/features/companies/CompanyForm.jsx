// src/features/companies/CompanyForm.jsx
import React, { useEffect } from 'react';
import { Modal, Form, Input } from 'antd';

export default function CompanyForm({ visible, onCancel, onSubmit, initialValues }) {
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue(initialValues || { name: '', industry: '', size: '', website: '' });
  }, [initialValues]);

  const handleOk = () => {
    form
      .validateFields()
      .then(values => {
        onSubmit(values);
        form.resetFields();
      })
      .catch(() => {});
  };

  return (
    <Modal
      visible={visible}
      title={initialValues ? 'Edit Company' : 'Add Company'}
      okText="Save"
      onCancel={onCancel}
      onOk={handleOk}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Company Name"
          rules={[{ required: true, message: 'Please enter company name' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="industry"
          label="Industry"
          rules={[{ required: true, message: 'Please enter industry' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="size"
          label="Size"
          rules={[{ required: true, message: 'Please enter company size' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="website"
          label="Website"
          rules={[{ required: true, message: 'Please enter website' }]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
}
