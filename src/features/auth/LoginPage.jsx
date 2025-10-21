import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { login } from './authSlice.js';
import { useLoginUserMutation } from './authApi.js';
import { Button, Form, Input, Card, message, Alert } from 'antd';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loginUser, { isLoading }] = useLoginUserMutation();
  const [error, setError] = useState('');

  const onFinish = async (values) => {
  setError('');
  try {
    const result = await loginUser(values).unwrap();

    if (result.accessToken) {
      // Save the real JWT token
      dispatch(login(result.accessToken));
      message.success('Login successful!');
      navigate('/dashboard');
    } else {
      setError('Invalid email or password.');
    }
    } catch (err) {
    setError('Login failed. Please try again.');
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
      }}
    >
      <Card title="Login" style={{ width: 320 }}>
        {error && (
          <Alert
            message={error}
            type="error"
            showIcon
            style={{ marginBottom: '1rem' }}
          />
        )}

        <Form name="login" onFinish={onFinish}>
          <Form.Item
            name="email"
            rules={[{ required: true, message: 'Please enter your email' }]}
          >
            <Input placeholder="Email" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Please enter your password' }]}
          >
            <Input.Password placeholder="Password" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={isLoading}
              block
            >
              Log In
            </Button>
          </Form.Item>

          <div style={{ textAlign: 'center' }}>
            <Link to="/register">Register</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
}
