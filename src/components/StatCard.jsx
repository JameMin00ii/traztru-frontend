import React from 'react';
import { Card, Typography, Space } from 'antd';

const { Title, Text } = Typography;

const StatCard = ({ title, subTitle, status, color, bgColor }) => {
  return (
    /*     <Card
          style={{
            height: '100%',
            backgroundColor: bgColor || '#fff',
            borderColor: bgColor || '#d9d9d9',
            textAlign: 'center',
            borderRadius: '8px'
          }}
          bodyStyle={{ padding: '24px 12px' }}
        >
          <Space direction="vertical" size={2}>
            <Title level={2} style={{ color: color || '#000', margin: 0 }}>
              {title}
            </Title>
            <Text style={{ color: color || '#555' }}>{subTitle}</Text>
            <Title level={4} style={{ color: color || '#000', marginTop: 10, margin: 0 }}>
              {status}
            </Title>
          </Space>
        </Card> */

    <Card style={{ 
      width: 300,
      backgroundColor: bgColor || '#fff',
      borderColor: bgColor || '#d9d9d9',
      textAlign: 'center',
      borderRadius: '8px'
      }}
      bodyStyle={{ padding: '24px 12px' }}  
      >
        <Space direction='vertical' size={2}>
          <Title level={2} style={{ color: color || '#000', margin: 0 }}>
            {title}
          </Title>
          <Text style={{ color: color || '#555' }}> {subTitle} </Text>
          <Title level={4} style={{ color: color || '#000', marginTop: 10, margin: 0 }}>
            {status}
          </Title>
        </Space>
    </Card>
  );
};

export default StatCard;