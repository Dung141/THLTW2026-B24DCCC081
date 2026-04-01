import React, { useState } from "react";
import { Table, Button, Modal, Input, Space, Popconfirm, Select, Drawer, Form, DatePicker } from "antd";
import HistoryModal from "./HistoryModal";
import dayjs from "dayjs";

export default function ApplicationPage({ applications, setApplications, clubs, history, setHistory, members, setMembers }) {
  const [selected, setSelected] = useState([]);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({});

  const handleAddEdit = () => {
    if (!form.name || form.name.trim() === "") {
      alert("Vui lòng nhập họ tên!");
      return;
    }
    if (!form.email || form.email.trim() === "") {
      alert("Vui lòng nhập email!");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      alert("Email không hợp lệ!");
      return;
    }
    if (!form.phone || form.phone.trim() === "") {
      alert("Vui lòng nhập SĐT!");
      return;
    }
    if (!/^\d{10,11}$/.test(form.phone.replace(/\D/g, ""))) {
      alert("SĐT phải là 10-11 chữ số!");
      return;
    }
    if (!form.club) {
      alert("Vui lòng chọn câu lạc bộ!");
      return;
    }

    if (editingId) {
      setApplications(applications.map(a => a.id === editingId ? { ...a, ...form } : a));
    } else {
      setApplications([...applications, { ...form, id: Date.now(), status: "PENDING" }]);
    }
    setAddOpen(false);
    setForm({});
    setEditingId(null);
  };

  const handleEdit = (app) => {
    setEditingId(app.id);
    setForm(app);
    setAddOpen(true);
  };

  const handleDelete = (id) => {
    setApplications(applications.filter(a => a.id !== id));
  };

  const approve = () => {
    if (selected.length === 0) {
      alert("Vui lòng chọn đơn đăng ký!");
      return;
    }

    const newHistories = [];
    const newMembers = [];
    const updated = applications.map(a => {
      if (selected.includes(a.id)) {
        if (a.status !== "APPROVED") {
          newHistories.push({
            id: Date.now() + Math.random(),
            applicantName: a.name,
            action: "APPROVED",
            time: new Date().toLocaleString()
          });
          if (!members.find(m => m.id === a.id)) {
            newMembers.push({ ...a, status: "APPROVED", club: a.club });
          }
          return { ...a, status: "APPROVED" };
        }
      }
      return a;
    });

    setApplications(updated);
    if (newMembers.length > 0) {
      setMembers(prev => [...prev, ...newMembers]);
    }
    if (newHistories.length > 0) {
      setHistory(prev => [...prev, ...newHistories]);
    }
    setSelected([]);
  };

  const reject = () => {
    if (selected.length === 0) {
      alert("Vui lòng chọn đơn đăng ký!");
      return;
    }
    if (!reason || reason.trim() === "") {
      alert("Vui lòng nhập lý do từ chối!");
      return;
    }

    const newHistories = [];
    const updated = applications.map(a => {
      if (selected.includes(a.id)) {
        if (a.status !== "REJECTED") {
          newHistories.push({
            id: Date.now() + Math.random(),
            applicantName: a.name,
            action: "REJECTED",
            note: reason,
            time: new Date().toLocaleString()
          });
          return { ...a, status: "REJECTED", note: reason };
        }
      }
      return a;
    });

    setApplications(updated);
    if (newHistories.length > 0) {
      setHistory(prev => [...prev, ...newHistories]);
    }
    setRejectOpen(false);
    setReason("");
    setSelected([]);
  };

  const columns = [
    { title: "Tên", dataIndex: "name", sorter: (a, b) => a.name.localeCompare(b.name) },
    { title: "Email", dataIndex: "email" },
    { title: "SĐT", dataIndex: "phone" },
    { title: "Giới tính", dataIndex: "gender", filters: [{ text: "Nam", value: "Nam" }, { text: "Nữ", value: "Nữ" }], onFilter: (v, r) => r.gender === v },
    { title: "Địa chỉ", dataIndex: "address" },
    { title: "Sở trường", dataIndex: "major" },
    { title: "CLB chọn", dataIndex: "club" },
    { 
      title: "Trạng thái", 
      dataIndex: "status",
      filters: [{ text: "Chưa duyệt", value: "PENDING" }, { text: "Đã duyệt", value: "APPROVED" }, { text: "Đã từ chối", value: "REJECTED" }],
      onFilter: (v, r) => r.status === v,
      render: (v) => {
        const colors = { PENDING: "orange", APPROVED: "green", REJECTED: "red" };
        const labels = { PENDING: "Chưa duyệt", APPROVED: "Đã duyệt", REJECTED: "Đã từ chối" };
        return <span style={{ color: colors[v] }}>{labels[v]}</span>;
      }
    },
    {
      title: "Thao tác",
      key: "action",
      width: 180,
      render: (_, record) => (
        <Space size="small">
          <Button type="primary" size="small" onClick={() => handleEdit(record)}>Sửa</Button>
          <Popconfirm title="Xóa?" onConfirm={() => handleDelete(record.id)}>
            <Button danger size="small">Xóa</Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div>
      <div style={{ marginBottom: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Button type="primary" onClick={() => { setEditingId(null); setForm({}); setAddOpen(true); }}>+ Thêm đơn</Button>
        <Button type="dashed" onClick={approve} disabled={selected.length === 0}>
          ✓ Duyệt {selected.length} đơn
        </Button>
        <Button danger onClick={() => setRejectOpen(true)} disabled={selected.length === 0}>
          ✗ Từ chối {selected.length} đơn
        </Button>
        <Button onClick={() => setShowHistory(true)}>📋 Lịch sử thao tác</Button>
      </div>

      <Table
        rowKey="id"
        dataSource={applications}
        columns={columns}
        rowSelection={{
          selectedRowKeys: selected,
          onChange: (keys) => setSelected(keys)
        }}
        pagination={{ pageSize: 10 }}
        scroll={{ x: 1200 }}
      />

      <Modal 
        title={editingId ? "Chỉnh sửa đơn đăng ký" : "Thêm đơn đăng ký mới"}
        open={addOpen} 
        onOk={handleAddEdit} 
        onCancel={() => { setAddOpen(false); setForm({}); setEditingId(null); }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Input placeholder="Họ tên" value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input placeholder="Email" value={form.email || ""} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input placeholder="SĐT" value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <Select placeholder="Giới tính" value={form.gender || undefined} onChange={(v) => setForm({ ...form, gender: v })}>
            <Select.Option value="Nam">Nam</Select.Option>
            <Select.Option value="Nữ">Nữ</Select.Option>
          </Select>
          <Input placeholder="Địa chỉ" value={form.address || ""} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          <Input placeholder="Sở trường" value={form.major || ""} onChange={(e) => setForm({ ...form, major: e.target.value })} />
          <Select placeholder="Câu lạc bộ" value={form.club || undefined} onChange={(v) => setForm({ ...form, club: v })}>
            {clubs.map(c => <Select.Option key={c.id} value={c.name}>{c.name}</Select.Option>)}
          </Select>
          <Input.TextArea placeholder="Lý do đăng ký" value={form.reason || ""} onChange={(e) => setForm({ ...form, reason: e.target.value })} rows={2} />
        </div>
      </Modal>

      <Modal 
        title={`Từ chối ${selected.length} đơn`}
        open={rejectOpen} 
        onOk={reject} 
        onCancel={() => { setRejectOpen(false); setReason(""); }}
      >
        <Input.TextArea
          placeholder="Nhập lý do từ chối"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows={3}
        />
      </Modal>

      <HistoryModal open={showHistory} data={history} onClose={() => setShowHistory(false)} />
    </div>
  );
}
