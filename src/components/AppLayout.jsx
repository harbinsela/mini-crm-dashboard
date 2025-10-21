// src/components/AppLayout.jsx
import React, { useState } from 'react';
import { Layout, Menu, Typography } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice.js';
import {
  DashboardOutlined,
  UserOutlined,
  TeamOutlined,
  ShopOutlined,
  LogoutOutlined,
} from '@ant-design/icons';

const { Sider, Header, Content } = Layout;
const { Title } = Typography;

export default function AppLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const dispatch = useDispatch();
  const selectedKey = location.pathname;

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        style={{
          background: 'linear-gradient(180deg, #c9a100, #8a6d00)',
        }}
      >
        <div
          style={{
            color: '#fff',
            textAlign: 'center',
            padding: '16px',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            letterSpacing: '1px',
          }}
        >
          {collapsed ? 'CRM' : 'Mini CRM'}
        </div>

        <Menu theme="dark" selectedKeys={[selectedKey]} mode="inline">
          <Menu.Item key="/dashboard" icon={<DashboardOutlined />}>
            <Link to="/dashboard">Dashboard</Link>
          </Menu.Item>
          <Menu.Item key="/contacts" icon={<TeamOutlined />}>
            <Link to="/contacts">Contacts</Link>
          </Menu.Item>
          <Menu.Item key="/companies" icon={<ShopOutlined />}>
            <Link to="/companies">Companies</Link>
          </Menu.Item>
          <Menu.Item key="/profile" icon={<UserOutlined />}>
            <Link to="/profile">Profile</Link>
          </Menu.Item>
          <Menu.Item
            key="/logout"
            icon={<LogoutOutlined />}
            onClick={() => dispatch(logout())}
          >
            Logout
          </Menu.Item>
        </Menu>
      </Sider>

      <Layout>
        <Header
          style={{
            background: '#f0f2f5',
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Title level={3} style={{ margin: 0 }}>
            Dashboard Home
          </Title>
        </Header>

        <Content style={{ margin: '24px' }}>
          <div
            style={{
              background: '#fff',
              padding: 24,
              minHeight: 'calc(100vh - 128px)',
              borderRadius: 12,
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            }}
          >
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
