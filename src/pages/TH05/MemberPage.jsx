import React, { useState } from "react";
import { Table, Button, Modal, Select, Space } from "antd";

export default function MemberPage({ members, setMembers, clubs }) {
  const [selected, setSelected] = useState([]);
  const [open, setOpen] = useState(false);
  const [newClub, setNewClub] = useState("");
  const [filterClub, setFilterClub] = useState(null);

  const changeClub = () => {
    if (selected.length === 0) {
      alert("Vui lòng chọn thành viên!");
      return;
    }
    if (!newClub || newClub.trim() === "") {
      alert("Vui lòng chọn CLB muốn chuyển đến!");
      return;
    }
    
    const updated = members.map(m =>
      selected.includes(m.id) ? { ...m, club: newClub } : m
    );
    setMembers(updated);
    setOpen(false);
    setNewClub("");
    setSelected([]);
  };

  const filteredMembers = filterClub ? members.filter(m => m.club === filterClub) : members;

  const columns = [
    { title: "Tên", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    { title: "SĐT", dataIndex: "phone" },
    { title: "Giới tính", dataIndex: "gender" },
    { title: "Địa chỉ", dataIndex: "address" },
    { title: "Sở trường", dataIndex: "major" },
    { 
      title: "Câu lạc bộ", 
      dataIndex: "club",
      filters: clubs.map(c => ({ text: c.name, value: c.name })),
      onFilter: (value, record) => record.club === value
    }
  ];

  return (
    <div>
      <div style={{ marginBottom: 16, display: "flex", gap: 8, alignItems: "center" }}>
        <span>Lọc theo CLB:</span>
        <Select 
          placeholder="Chọn CLB" 
          style={{ width: 200 }}
          value={filterClub}
          onChange={setFilterClub}
          allowClear
        >
          {clubs.map(c => <Select.Option key={c.id} value={c.name}>{c.name}</Select.Option>)}
        </Select>
        <Button 
          type="primary" 
          onClick={() => setOpen(true)} 
          disabled={selected.length === 0}
        >
          ➢ Chuyển {selected.length} thành viên (CLB)
        </Button>
      </div>

      <Table
        rowKey="id"
        dataSource={filteredMembers}
        columns={columns}
        rowSelection={{
          selectedRowKeys: selected,
          onChange: (keys) => setSelected(keys)
        }}
        pagination={{ pageSize: 10 }}
        scroll={{ x: 900 }}
      />

      <Modal 
        title={`Chuyển ${selected.length} thành viên sang CLB khác`}
        open={open} 
        onOk={changeClub} 
        onCancel={() => { setOpen(false); setNewClub(""); }}
      >
        <p>Chọn câu lạc bộ muốn chuyển đến:</p>
        <Select placeholder="Câu lạc bộ" style={{ width: "100%" }} value={newClub || undefined} onChange={setNewClub}>
          {clubs.map(c => <Select.Option key={c.id} value={c.name}>{c.name}</Select.Option>)}
        </Select>
      </Modal>
    </div>
  );
}
