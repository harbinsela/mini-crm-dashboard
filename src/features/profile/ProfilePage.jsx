// src/features/profile/ProfilePage.jsx
import React, { useState, useEffect } from 'react';
import { Card, Button, Avatar, Spin, Row, Col, message } from 'antd';
import { useGetProfileQuery } from './profileApi';
import ProfileForm from './ProfileForm';

const ProfilePage = () => {
  const { data: user, isLoading, isError } = useGetProfileQuery();
  const [modalVisible, setModalVisible] = useState(false);
  const [profile, setProfile] = useState(null);

  // Initialize profile from localStorage or API
  useEffect(() => {
    if (user) {
      const savedProfile = localStorage.getItem('profile');
      if (savedProfile) {
        setProfile(JSON.parse(savedProfile));
      } else {
        setProfile(user);
      }
    }
  }, [user]);

  if (isLoading || !profile) return <Spin />;
  if (isError) return <p>Error loading profile.</p>;

  const handleEdit = () => {
    setModalVisible(true);
  };

  const handleSubmit = (values) => {
    const updatedProfile = { ...profile, ...values };
    setProfile(updatedProfile);
    localStorage.setItem('profile', JSON.stringify(updatedProfile));
    message.success('Profile updated successfully!');
    setModalVisible(false);
  };

  return (
    <div style={{ padding: 24, minHeight: '100%' }}>
      <h2>Profile</h2>
      <Card>
        <Row gutter={16} align="middle">
          <Col>
            <Avatar size={100} src={profile.avatar} />
          </Col>
          <Col flex="auto">
            <p><strong>Name:</strong> {profile.name}</p>
            <p><strong>Email:</strong> {profile.email}</p>
            <Button type="primary" onClick={handleEdit}>
              Edit Profile
            </Button>
          </Col>
        </Row>
      </Card>

      <ProfileForm
        visible={modalVisible}
        initialValues={profile}
        onCancel={() => setModalVisible(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default ProfilePage;
