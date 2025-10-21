// src/features/profile/ProfileForm.jsx
import React, { useEffect, useState } from 'react';
import { Modal, Form, Input, Avatar, Row, Col } from 'antd';

const ProfileForm = ({ visible, onCancel, onSubmit, initialValues }) => {
  const [form] = Form.useForm();
  const [avatarPreview, setAvatarPreview] = useState('');

  useEffect(() => {
    form.setFieldsValue(initialValues || { name: '', avatar: '', email: '' });
    setAvatarPreview(initialValues?.avatar || '');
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
      title="Edit Profile"
      open={visible}
      onCancel={onCancel}
      onOk={handleOk}
      okText="Save"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Name"
          rules={[{ required: true, message: 'Please enter your name' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Please enter your email' },
            { type: 'email', message: 'Enter a valid email' },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item name="avatar" label="Avatar URL">
          <Input
            placeholder="Enter avatar URL"
            onChange={(e) => setAvatarPreview(e.target.value)}
          />
        </Form.Item>

        {avatarPreview && (
          <Row justify="center">
            <Col>
              <Avatar size={100} src={avatarPreview} />
            </Col>
          </Row>
        )}
      </Form>
    </Modal>
  );
};

export default ProfileForm;
