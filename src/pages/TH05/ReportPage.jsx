import React from "react";
import { Card, Row, Col, Statistic, Table } from "antd";
import { TeamOutlined, FileTextOutlined, CheckOutlined, CloseOutlined, ClockCircleOutlined } from "@ant-design/icons";

export default function ReportPage({ clubs, applications }) {
  const totalClubs = clubs.length;
  const pendingApps = applications.filter(a => a.status === "PENDING").length;
  const approvedApps = applications.filter(a => a.status === "APPROVED").length;
  const rejectedApps = applications.filter(a => a.status === "REJECTED").length;

  const clubStats = clubs.map(club => ({
    key: club.id,
    club: club.name,
    pending: applications.filter(a => a.club === club.name && a.status === "PENDING").length,
    approved: applications.filter(a => a.club === club.name && a.status === "APPROVED").length,
    rejected: applications.filter(a => a.club === club.name && a.status === "REJECTED").length,
  }));

  const columns = [
    { title: "Câu lạc bộ", dataIndex: "club", key: "club" },
    { title: "Chưa duyệt", dataIndex: "pending", key: "pending", sorter: (a, b) => a.pending - b.pending },
    { title: "Đã duyệt", dataIndex: "approved", key: "approved", sorter: (a, b) => a.approved - b.approved },
    { title: "Đã từ chối", dataIndex: "rejected", key: "rejected", sorter: (a, b) => a.rejected - b.rejected },
  ];

  return (
    <div>
      <h2>Báo cáo và Thống kê</h2>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Tổng số CLB" value={totalClubs} prefix={<TeamOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Tổng đơn đăng ký" value={applications.length} prefix={<FileTextOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Chưa duyệt" value={pendingApps} valueStyle={{ color: "#faad14" }} prefix={<ClockCircleOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Đã duyệt" value={approvedApps} valueStyle={{ color: "#52c41a" }} prefix={<CheckOutlined />} />
          </Card>
        </Col>
      </Row>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Đã từ chối" value={rejectedApps} valueStyle={{ color: "#f5222d" }} prefix={<CloseOutlined />} />
          </Card>
        </Col>
      </Row>
      <Card title="Số đơn đăng ký theo từng CLB" style={{ marginTop: 24 }}>
        <Table columns={columns} dataSource={clubStats} pagination={{ pageSize: 5 }} />
      </Card>
    </div>
  );
}
