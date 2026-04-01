import React, { useState } from "react";
import { Table, Button, Modal, Input, Switch, Space, Popconfirm, DatePicker, Drawer } from "antd";
import dayjs from "dayjs";

export default function ClubPage({ clubs, setClubs, applications }) {
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({});
  const [showMembers, setShowMembers] = useState(false);
  const [selectedClubId, setSelectedClubId] = useState(null);

  const handleAddEdit = () => {
    if (!form.name || form.name.trim() === "") {
      alert("Vui lòng nhập tên CLB!");
      return;
    }
    if (!form.president || form.president.trim() === "") {
      alert("Vui lòng nhập tên chủ nhiệm!");
      return;
    }
    
    if (editingId) {
      setClubs(clubs.map(c => c.id === editingId ? { ...c, ...form } : c));
    } else {
      const nameExists = clubs.some(c => c.name.toLowerCase() === form.name.toLowerCase());
      if (nameExists) {
        alert("Tên CLB đã tồn tại!");
        return;
      }
      setClubs([...clubs, { ...form, id: Date.now() }]);
    }
    setOpen(false);
    setForm({});
    setEditingId(null);
  };

  const handleEdit = (club) => {
    setEditingId(club.id);
    setForm(club);
    setOpen(true);
  };

  const handleDelete = (id) => {
    setClubs(clubs.filter(c => c.id !== id));
  };

  const handleViewMembers = (id) => {
    setSelectedClubId(id);
    setShowMembers(true);
  };

  const selectedClub = clubs.find(c => c.id === selectedClubId);
  const clubMembers = selectedClub 
    ? applications.filter(a => a.club === selectedClub.name && a.status === "APPROVED")
    : [];

  const columns = [
    { 
      title: "Ảnh", 
      dataIndex: "image",
      render: (img) => img ? <img src={img} alt="club" style={{ width: 50, height: 50, borderRadius: 4, objectFit: "cover" }} /> : "-"
    },
    { title: "Tên CLB", dataIndex: "name", sorter: (a, b) => a.name.localeCompare(b.name) },
    { title: "Ngày thành lập", dataIndex: "foundedDate" },
    { title: "Chủ nhiệm", dataIndex: "president" },
    {
      title: "Hoạt động",
      dataIndex: "isActive",
      render: (v) => (v ? "Có" : "Không"),
      filters: [{ text: "Có", value: true }, { text: "Không", value: false }],
      onFilter: (value, record) => record.isActive === value
    },
    {
      title: "Thao tác",
      key: "action",
      width: 250,
      render: (_, record) => (
        <Space size="small">
          <Button type="primary" size="small" onClick={() => handleEdit(record)}>Sửa</Button>
          <Button size="small" onClick={() => handleViewMembers(record.id)}>Thành viên</Button>
          <Popconfirm title="Xóa CLB?" description="Bạn chắc chắn?" onConfirm={() => handleDelete(record.id)}>
            <Button danger size="small">Xóa</Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={() => { setEditingId(null); setForm({}); setOpen(true); }}>+ Thêm CLB mới</Button>
      </div>

      <Table rowKey="id" dataSource={clubs} columns={columns} pagination={{ pageSize: 10 }} />

      <Modal 
        title={editingId ? "Chỉnh sửa CLB" : "Thêm CLB mới"}
        open={open} 
        onOk={handleAddEdit} 
        onCancel={() => { setOpen(false); setForm({}); setEditingId(null); }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Input
            placeholder="Tên CLB"
            value={form.name || ""}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            placeholder="Link ảnh đại diện"
            value={form.image || ""}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />
          <DatePicker 
            placeholder="Ngày thành lập"
            value={form.foundedDate ? dayjs(form.foundedDate) : null}
            onChange={(date) => setForm({ ...form, foundedDate: date?.format('YYYY-MM-DD') })}
          />
          <Input.TextArea
            placeholder="Mô tả (hỗ trợ HTML)"
            value={form.description || ""}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3}
          />
          <Input
            placeholder="Chủ nhiệm"
            value={form.president || ""}
            onChange={(e) => setForm({ ...form, president: e.target.value })}
          />
          <div>
            <Switch
              checked={form.isActive !== false}
              onChange={(v) => setForm({ ...form, isActive: v })}
            /> Hoạt động
          </div>
        </div>
      </Modal>

      <Drawer
        title={`Thành viên - ${selectedClub?.name}`}
        onClose={() => setShowMembers(false)}
        open={showMembers}
        width={700}
      >
        <Table 
          rowKey="id" 
          dataSource={clubMembers} 
          columns={[
            { title: "Tên", dataIndex: "name", width: 120 },
            { title: "Email", dataIndex: "email", width: 150 },
            { title: "SĐT", dataIndex: "phone", width: 100 },
            { title: "Sở trường", dataIndex: "major", width: 150 }
          ]}
          pagination={{ pageSize: 5 }}
        />
        {clubMembers.length === 0 && <p>Chưa có thành viên nào</p>}
      </Drawer>
    </div>
  );
}
