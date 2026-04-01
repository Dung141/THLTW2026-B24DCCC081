import React, { useState } from "react";
import { Tabs } from "antd";
import ClubPage from "./ClubPage";
import ApplicationPage from "./ApplicationPage";
import MemberPage from "./MemberPage";
import ReportPage from "./ReportPage";

export default function TH05() {
  const [clubs, setClubs] = useState([
    { id: 1, name: "IT Club", image: "https://via.placeholder.com/100", foundedDate: "2023-01-15", description: "<p>Câu lạc bộ công nghệ thông tin</p>", president: "Nguyễn Văn A", isActive: true },
    { id: 2, name: "Music Club", image: "https://via.placeholder.com/100", foundedDate: "2023-03-20", description: "<p>Câu lạc bộ âm nhạc</p>", president: "Trần Thị B", isActive: true }
  ]);
  const [applications, setApplications] = useState([]);
  const [members, setMembers] = useState([]);
  const [history, setHistory] = useState([]);

  return (
    <div style={{ padding: 20 }}>
      <h1>TH05 - Quản lý Câu lạc bộ</h1>
      <Tabs>
        <Tabs.TabPane tab="Quản lý CLB" key="clubs">
          <ClubPage clubs={clubs} setClubs={setClubs} applications={applications} />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Đơn đăng ký" key="apps">
          <ApplicationPage applications={applications} setApplications={setApplications} clubs={clubs} history={history} setHistory={setHistory} members={members} setMembers={setMembers} />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Thành viên" key="members">
          <MemberPage members={members} setMembers={setMembers} clubs={clubs} />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Báo cáo & Thống kê" key="report">
          <ReportPage clubs={clubs} applications={applications} />
        </Tabs.TabPane>
      </Tabs>
    </div>
  );
}
