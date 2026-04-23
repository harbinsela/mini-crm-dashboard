// src/components/AppLayout.jsx
import React, { useState } from 'react';
import { Layout } from 'antd';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice.js';
import {
  DashboardOutlined,
  UserOutlined,
  TeamOutlined,
  ShopOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons';

const { Sider, Content } = Layout;

const NAV_ITEMS = [
  { key: '/dashboard',  label: 'Dashboard', icon: <DashboardOutlined /> },
  { key: '/contacts',   label: 'Contacts',  icon: <TeamOutlined /> },
  { key: '/companies',  label: 'Companies', icon: <ShopOutlined /> },
  { key: '/profile',    label: 'Profile',   icon: <UserOutlined /> },
];

const PAGE_TITLES = {
  '/dashboard':  'Dashboard',
  '/contacts':   'Contacts',
  '/companies':  'Companies',
  '/profile':    'Profile',
};

export default function AppLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const selected  = location.pathname;
  const pageTitle = PAGE_TITLES[selected] ?? 'CRM';

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <Layout style={{ minHeight: '100vh', background: '#0a0a0a' }}>

      {/* ── Sidebar ─────────────────────────────────────────────── */}
      <Sider
        collapsed={collapsed}
        width={220}
        collapsedWidth={64}
        style={{
          background: '#0f0f0f',
          borderRight: '1px solid #2a2a2a',
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Logo */}
        <div style={{
          padding: collapsed ? '20px 0' : '24px 20px 20px',
          borderBottom: '1px solid #1e1e1e',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          justifyContent: collapsed ? 'center' : 'flex-start',
          minHeight: 72,
        }}>
          {/* Amber square logo mark */}
          <div style={{
            width: 28,
            height: 28,
            background: '#e8920a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            fontFamily: '"Courier New", monospace',
            fontWeight: 700,
            fontSize: 14,
            color: '#000',
            letterSpacing: '-1px',
          }}>
            CR
          </div>
          {!collapsed && (
            <span style={{
              fontFamily: '"Courier New", monospace',
              fontWeight: 700,
              fontSize: 15,
              color: '#e8920a',
              letterSpacing: '3px',
              textTransform: 'uppercase',
            }}>
              MINI_CRM
            </span>
          )}
        </div>

        {/* Nav links */}
        <nav style={{ flex: 1, padding: '12px 0' }}>
          {NAV_ITEMS.map(({ key, label, icon }) => {
            const active = selected === key;
            return (
              <Link
                key={key}
                to={key}
                style={{ textDecoration: 'none', display: 'block' }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: collapsed ? '13px 0' : '13px 20px',
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  borderLeft: active ? '3px solid #e8920a' : '3px solid transparent',
                  background: active ? 'rgba(232,146,10,0.08)' : 'transparent',
                  transition: 'all 0.15s ease',
                  cursor: 'pointer',
                  position: 'relative',
                }}>
                  <span style={{
                    fontSize: 16,
                    color: active ? '#e8920a' : '#555',
                    transition: 'color 0.15s',
                    display: 'flex',
                  }}>
                    {icon}
                  </span>
                  {!collapsed && (
                    <span style={{
                      fontFamily: '"Courier New", monospace',
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: '1.5px',
                      textTransform: 'uppercase',
                      color: active ? '#e8e8e8' : '#555',
                      transition: 'color 0.15s',
                    }}>
                      {label}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Logout + collapse toggle */}
        <div style={{ borderTop: '1px solid #1e1e1e', padding: '8px 0 0' }}>
          <div
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: collapsed ? '13px 0' : '13px 20px',
              justifyContent: collapsed ? 'center' : 'flex-start',
              borderLeft: '3px solid transparent',
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            <span style={{ fontSize: 16, color: '#555', display: 'flex' }}>
              <LogoutOutlined />
            </span>
            {!collapsed && (
              <span style={{
                fontFamily: '"Courier New", monospace',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: '#555',
              }}>
                Logout
              </span>
            )}
          </div>

          <div
            onClick={() => setCollapsed(!collapsed)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: collapsed ? '13px 0 20px' : '13px 20px 20px',
              justifyContent: collapsed ? 'center' : 'flex-start',
              borderLeft: '3px solid transparent',
              cursor: 'pointer',
            }}
          >
            <span style={{ fontSize: 14, color: '#333', display: 'flex' }}>
              {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            </span>
            {!collapsed && (
              <span style={{
                fontFamily: '"Courier New", monospace',
                fontSize: 10,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: '#333',
              }}>
                Collapse
              </span>
            )}
          </div>
        </div>
      </Sider>

      {/* ── Main area ───────────────────────────────────────────── */}
      <Layout style={{ background: '#0a0a0a', flex: 1, minWidth: 0 }}>

        {/* Header bar */}
        <div style={{
          height: 56,
          borderBottom: '1px solid #1a1a1a',
          display: 'flex',
          alignItems: 'center',
          padding: '0 28px',
          background: '#0a0a0a',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          gap: 16,
        }}>
          {/* Blinking cursor decoration */}
          <span style={{
            fontFamily: '"Courier New", monospace',
            fontSize: 11,
            color: '#333',
            letterSpacing: '2px',
            userSelect: 'none',
          }}>
            ~/crm/
          </span>
          <span style={{
            fontFamily: '"Courier New", monospace',
            fontSize: 13,
            fontWeight: 700,
            color: '#e8920a',
            letterSpacing: '3px',
            textTransform: 'uppercase',
          }}>
            {pageTitle}
          </span>
          <span style={{
            fontFamily: '"Courier New", monospace',
            fontSize: 13,
            color: '#2a2a2a',
          }}>
            _
          </span>
          {/* Right side system info */}
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 20, alignItems: 'center' }}>
            <span style={{
              fontFamily: '"Courier New", monospace',
              fontSize: 10,
              color: '#2e2e2e',
              letterSpacing: '1px',
            }}>
              SYS:OK
            </span>
            <div style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: '#2e7d32',
              boxShadow: '0 0 6px #2e7d32',
            }} />
          </div>
        </div>

        {/* Content */}
        <Content style={{ padding: '28px', minHeight: 'calc(100vh - 56px)' }}>
          <div style={{
            background: '#0f0f0f',
            border: '1px solid #1e1e1e',
            minHeight: 'calc(100vh - 140px)',
            padding: '28px',
          }}>
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}