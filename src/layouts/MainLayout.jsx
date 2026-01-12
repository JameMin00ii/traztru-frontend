// src/layouts/MainLayout.jsx
import React, { useState } from 'react';
import { Layout, Menu, theme } from 'antd';
import { 
  AppstoreOutlined, 
  BarChartOutlined, 
  CloudOutlined, 
  TeamOutlined, 
  UserOutlined 
} from '@ant-design/icons';
import Navbar from '../components/Navbar';

const { Content, Sider } = Layout;

const MainLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible collapsed={collapsed} onCollapse={(value) => setCollapsed(value)} width={250} style={{ background: '#001529' }}>
        <div style={{ height: 32, margin: 16, background: 'rgba(255, 255, 255, 0.2)', borderRadius: 6 }} />
        <Menu theme="dark" defaultSelectedKeys={['1']} mode="inline">
          <Menu.Item key="1" icon={<AppstoreOutlined />}>ภาพรวม (Dashboard)</Menu.Item>
          <Menu.Item key="2" icon={<BarChartOutlined />}>สถิติพื้นที่</Menu.Item>
          <Menu.Item key="3" icon={<CloudOutlined />}>ข้อมูลลานเท</Menu.Item>
          <Menu.SubMenu key="sub1" icon={<UserOutlined />} title="ผู้ใช้งาน">
            <Menu.Item key="4">เจ้าหน้าที่</Menu.Item>
            <Menu.Item key="5">เกษตรกร</Menu.Item>
          </Menu.SubMenu>
          <Menu.Item key="9" icon={<TeamOutlined />}>จัดการทีม</Menu.Item>
        </Menu>
      </Sider>
      <Layout>
        <Navbar />
        <Content style={{ margin: '16px' }}>
          <div style={{ padding: 24, minHeight: 360, background: colorBgContainer, borderRadius: '8px' }}>
            {children} 
            {/* children คือเนื้อหาของแต่ละหน้าที่จะเปลี่ยนไปเรื่อยๆ */}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;