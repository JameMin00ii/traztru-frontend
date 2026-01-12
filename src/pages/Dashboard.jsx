// src/pages/Dashboard.jsx
import React from 'react';
import { Row, Col } from 'antd';
import StatCard from '../components/StatCard';
import SummaryTable from '../components/SummaryTable';
import { tableData } from '../data/mockData'; // ดึงข้อมูลจากไฟล์ data

const Dashboard = () => {
  return (
    <>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={12} lg={6}>
          <StatCard title="100 แปลง" subTitle="(324 ไร่)" status="รอลงข้อมูล" />
        </Col>
        <Col xs={24} sm={12} md={12} lg={6}>
          <StatCard title="24 แปลง" subTitle="(110 ไร่)" status="รออนุมัติ" color="#fff" bgColor="#F6A640" />
        </Col>
        <Col xs={24} sm={12} md={12} lg={6}>
          <StatCard title="52 แปลง" subTitle="(180 ไร่)" status="อนุมัติแล้ว" color="#fff" bgColor="#56A456" />
        </Col>
        <Col xs={24} sm={12} md={12} lg={6}>
          <StatCard title="20 แปลง" subTitle="(40 ไร่)" status="ไม่อนุมัติ" color="#fff" bgColor="#D86B52" />
        </Col>
      </Row>

      <SummaryTable data={tableData} />
    </>
  );
};

export default Dashboard;