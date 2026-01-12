import React, { useState } from 'react';
import { Layout, Menu, theme } from 'antd';
import { 
  BarChartOutlined,     // แดชบอร์ด
  UserOutlined,         // ใบสมัครชาวสวน
  CarOutlined,          // สินค้าเข้าโรงงาน
  ExperimentOutlined,   // ล็อตการผลิต
  SendOutlined,         // รายการส่งน้ำมันปาล์ม
  SettingOutlined,      // ตั้งค่า
  EnvironmentOutlined,  // โรงงาน

} from '@ant-design/icons';
import Navbar from '../components/Navbar';
import { lazy } from 'react';

const { Content, Sider } = Layout;

const MainLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  // กำหนดรายการเมนูตามรูปภาพที่ส่งมา
  const items = [
    { key: '1', icon: <BarChartOutlined/>, label: 'แดชบอร์ด' },
    { key: '2', icon: <UserOutlined/>, label: 'ใบสมัครชาวสวน' },
    { key: '3', icon: <CarOutlined/>, label: 'สินค้าเข้าโรงงาน' },
    { key: '4', icon: <ExperimentOutlined/>, label: 'ล็อตการผลิต' },
    { key: '7', icon: <SendOutlined />, label: 'รายการส่งน้ำมันปาล์ม' },
    { key: '8', icon: <SettingOutlined />, label: 'ตั้งค่า' },
    { key: '9', icon: <EnvironmentOutlined />, label: 'โรงงาน' },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      
      {/* เปลี่ยน theme เป็น light และปรับ style ให้เหมือนรูป */}
      <Sider 
        collapsible 
        collapsed={collapsed} 
        onCollapse={(value) => setCollapsed(value)} 
        width={260} 
        theme="light"
        style={{ 
            borderRight: '1px solid #f0f0f0',
            position: 'fixed', // ทำให้ Sidebar อยู่กับที่เวลาเลื่อนหน้าจอ
            height: '100vh',
            left: 0,
            top: 0,
            zIndex: 100
        }}
      >
        {/* ส่วน Logo ด้านบน */}
        <div style={{ 
            height: 100, 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            flexDirection: 'column',
            margin: '16px 0'
        }}>
           {/* ถ้ามีไฟล์รูป Logo ให้ใช้ Tag <img> ตรงนี้แทนครับ */}
           {/* <img src="/logo.png" alt="Logo" style={{ width: '80%' }} /> */}
           
           {/* อันนี้ทำ Logo จำลองด้วย Text ให้ดูไปก่อนครับ */}
           <div style={{ fontSize: '32px', color: '#1B4D3E', fontWeight: 'bold' }}>
             TRAZTRU
           </div>
        </div>

        <Menu 
            theme="light" 
            defaultSelectedKeys={['1']} 
            mode="inline" 
            items={items}
            style={{ borderRight: 0 }}
        />
      </Sider>

      <Layout style={{ marginLeft: collapsed ? 80 : 260, transition: 'all 0.2s' }}>
        <Navbar />
        <Content style={{ margin: '16px' }}>
          <div style={{ padding: 24, minHeight: 360, background: colorBgContainer, borderRadius: '8px' }}>
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;