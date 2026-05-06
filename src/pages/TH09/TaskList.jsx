import { useState, useMemo } from "react";
import { Table, Button, Input, Popconfirm, Select, Tag, Space } from "antd";
import dayjs from "dayjs";
import { STATUS } from "./data";
import TaskForm from "./TaskForm";

const statusOptions = [
  { value: "all", label: "Tất cả" },
  ...STATUS.map((status) => ({ value: status.id, label: status.title })),
];

const statusLabel = STATUS.reduce((acc, status) => {
  acc[status.id] = status.title;
  return acc;
}, {});

const priorityLabel = { high: "Cao", medium: "Trung bình", low: "Thấp" };

export default function TaskList({ tasks, setTasks }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [edit, setEdit] = useState(null);

  const save = (data) => {
    const taskData = {
      ...edit,
      ...data,
      deadline: dayjs(data.deadline).format("YYYY-MM-DD"),
      tags: data.tags || [],
    };

    if (edit) {
      setTasks(tasks.map((t) => (t.id === edit.id ? { ...t, ...taskData } : t)));
    } else {
      setTasks([
        ...tasks,
        {
          ...taskData,
          id: Date.now(),
          status: data.status || "todo",
        },
      ]);
    }

    setOpen(false);
    setEdit(null);
  };

  const remove = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const filtered = useMemo(
    () =>
      tasks
        .filter((t) => {
          const text = `${t.name || ""} ${t.description || ""}`.toLowerCase();
          return text.includes(search.toLowerCase());
        })
        .filter((t) => (filterStatus === "all" ? true : t.status === filterStatus)),
    [tasks, search, filterStatus]
  );

  const columns = [
    {
      title: "Tên",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Mô tả",
      dataIndex: "description",
      key: "description",
      ellipsis: true,
      render: (value) => value || "-",
    },
    {
      title: "Deadline",
      dataIndex: "deadline",
      key: "deadline",
      sorter: (a, b) => dayjs(a.deadline).unix() - dayjs(b.deadline).unix(),
      render: (value) => value || "-",
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      filters: STATUS.map((status) => ({ text: status.title, value: status.id })),
      onFilter: (value, record) => record.status === value,
      render: (value) => statusLabel[value] || value,
    },
    {
      title: "Ưu tiên",
      dataIndex: "priority",
      key: "priority",
      render: (value) => priorityLabel[value] || "-",
    },
    {
      title: "Tags",
      dataIndex: "tags",
      key: "tags",
      render: (tags) =>
        (tags || []).map((tag) => (
          <Tag key={tag} color="blue">
            {tag}
          </Tag>
        )),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            onClick={() => {
              setEdit(record);
              setOpen(true);
            }}
          >
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có muốn xóa task này không?"
            onConfirm={() => remove(record.id)}
          >
            <Button danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ marginTop: 24 }}>
      <h2>Danh sách task</h2>

      <Space style={{ marginBottom: 16 }} wrap>
        <Input.Search
          placeholder="Tìm kiếm theo tên hoặc mô tả"
          allowClear
          onSearch={(value) => setSearch(value)}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 320 }}
        />

        <Select
          style={{ width: 180 }}
          value={filterStatus}
          onChange={setFilterStatus}
          options={statusOptions}
        />

        <Button type="primary" onClick={() => setOpen(true)}>
          Thêm task
        </Button>
      </Space>

      <Table columns={columns} dataSource={filtered} rowKey="id" pagination={{ pageSize: 6 }} />

      <TaskForm
        open={open}
        onClose={() => {
          setOpen(false);
          setEdit(null);
        }}
        onSave={save}
        edit={edit}
      />
    </div>
  );
}
