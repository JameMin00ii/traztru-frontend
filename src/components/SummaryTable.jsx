import React from 'react';
import { Card, Table, Typography } from 'antd';

const { Title } = Typography;

const SummaryTable = ({ data }) => {
  const columns = [
    { title: 'CC Name', dataIndex: 'name', key: 'name' },
    { title: 'จำนวนพื้นที่ (แปลง)', dataIndex: 'plots', key: 'plots', align: 'center' },
    { title: 'จำนวนพื้นที่ (ไร่)', dataIndex: 'rai', key: 'rai', align: 'center' },
    { title: 'รอลงข้อมูล (ไร่)', dataIndex: 'pendingData', key: 'pendingData', align: 'center' },
    { title: 'รออนุมัติ (ไร่)', dataIndex: 'pendingApprove', key: 'pendingApprove', align: 'center' },
    { title: 'อนุมัติ (ไร่)', dataIndex: 'approved', key: 'approved', align: 'center' },
    { title: 'ไม่อนุมัติ (ไร่)', dataIndex: 'rejected', key: 'rejected', align: 'center' },
  ];

  return (
    <Card style={{ borderRadius: '8px' }}>
      <Title level={3} style={{ marginTop: 0 }}>ตารางสรุปพื้นที่ลานเทปาล์ม(CC)</Title>
      <Table
        columns={columns}
        dataSource={data}
        pagination={false}
        bordered
        scroll={{ x: 800 }}
      />
    </Card>
  );
};

export default SummaryTable;