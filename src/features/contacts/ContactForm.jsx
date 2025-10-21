// src/features/contacts/ContactForm.jsx
import React, { useEffect } from 'react';
import { Modal, Form, Input, Select } from 'antd';
import { useGetCompaniesQuery } from '../companies/companiesApi';

const { Option } = Select;

const ContactForm = ({ visible, onCancel, onSubmit, initialValues }) => {
  const [form] = Form.useForm();
  const { data: companies = [] } = useGetCompaniesQuery();

  useEffect(() => {
    form.setFieldsValue(initialValues || { name: '', email: '', phone: '', companyId: '', tags: [] });
  }, [initialValues, form]);

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        onSubmit(values);
        form.resetFields();
      })
      .catch(() => {});
  };

  return (
    <Modal
      title={initialValues ? 'Edit Contact' : 'Add Contact'}
      open={visible}
      onCancel={onCancel}
      onOk={handleOk}
      okText="Save"
    >
      <Form form={form} layout="vertical">
        <Form.Item name="name" label="Name" rules={[{ required: true, message: 'Please enter name' }]}>
          <Input />
        </Form.Item>

        <Form.Item name="email" label="Email" rules={[{ required: true, message: 'Please enter email' }]}>
          <Input />
        </Form.Item>

        <Form.Item name="phone" label="Phone" rules={[{ required: true, message: 'Please enter phone' }]}>
          <Input />
        </Form.Item>

        <Form.Item name="companyId" label="Company">
          <Select allowClear placeholder="Select company">
            {companies.map((c) => (
              <Option key={c.id} value={c.id}>
                {c.name}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item name="tags" label="Tags">
          <Select mode="tags" placeholder="Enter tags" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ContactForm;
