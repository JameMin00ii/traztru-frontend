import React from 'react';
import { Layout, Typography } from 'antd';

const { Header } = Layout;
const { Title } = Typography;

const Navbar = () => {
  return (
    <Header style={{ 
      backgroundColor: '#fff', 
      padding: '0 24px', 
      display: 'flex', 
      alignItems: 'center', 
      borderBottom: '1px solid #f0f0f0',
      height: '64px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        {/* Logo จำลอง */}
        <div style={{ 
          width: 40, 
          height: 40, 
          background: '#1B4D3E', 
          borderRadius: '50%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          color: 'white',
          fontWeight: 'bold'
        }}>
          TZ
        </div> 
        <Title level={3} style={{ margin: 0 }}>TrazTru</Title>
      </div>
    </Header>
  );
};

export default Navbar;