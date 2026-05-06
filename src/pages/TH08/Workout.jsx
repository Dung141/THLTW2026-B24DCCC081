import { useMemo, useState } from "react";
import moment from "moment";
import {
  Table,
  Button,
  Modal,
  Input,
  Select,
  DatePicker,
  Popconfirm,
  Row,
  Col,
  InputNumber,
  Space,
} from "antd";
import { workouts as initialWorkouts } from "./data";

const { RangePicker } = DatePicker;

const workoutTypes = ["Cardio", "Gym", "Yoga", "HIIT", "Other"];
const statuses = ["Done", "Missed", "Planned"];

export default function Workout() {
  const [data, setData] = useState(initialWorkouts);
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [dateRange, setDateRange] = useState([]);
  const [form, setForm] = useState({
    date: "",
    type: workoutTypes[0],
    duration: 30,
    calories: 200,
    note: "",
    status: "Done",
  });

  const openModal = (record) => {
    if (record) {
      setEditing(record);
      setForm(record);
    } else {
      setEditing(null);
      setForm({
        date: "",
        type: workoutTypes[0],
        duration: 30,
        calories: 200,
        note: "",
        status: "Done",
      });
    }
    setVisible(true);
  };

  const save = () => {
    const item = { ...form, id: editing ? editing.id : Date.now() };
    if (editing) {
      setData(data.map((entry) => (entry.id === editing.id ? item : entry)));
    } else {
      setData([...data, item]);
    }
    setVisible(false);
  };

  const remove = (id) => {
    setData(data.filter((entry) => entry.id !== id));
  };

  const filteredData = useMemo(() => {
    return data
      .filter((item) =>
        item.type.toLowerCase().includes(search.toLowerCase()) ||
        item.note.toLowerCase().includes(search.toLowerCase())
      )
      .filter((item) => (typeFilter === "All" ? true : item.type === typeFilter))
      .filter((item) => {
        if (!dateRange || dateRange.length !== 2) return true;
        const from = dateRange[0].format("YYYY-MM-DD");
        const to = dateRange[1].format("YYYY-MM-DD");
        return item.date >= from && item.date <= to;
      });
  }, [data, search, typeFilter, dateRange]);

  const columns = [
    { title: "Ngày", dataIndex: "date", sorter: (a, b) => a.date.localeCompare(b.date) },
    { title: "Loại", dataIndex: "type" },
    { title: "Thời lượng (phút)", dataIndex: "duration" },
    { title: "Calo", dataIndex: "calories" },
    { title: "Ghi chú", dataIndex: "note" },
    { title: "Trạng thái", dataIndex: "status" },
    {
      title: "Hành động",
      render: (_, record) => (
        <Space>
          <Button type="link" onClick={() => openModal(record)}>
            Sửa
          </Button>
          <Popconfirm title="Xóa buổi tập này?" onConfirm={() => remove(record.id)}>
            <Button danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ marginTop: 24 }}>
      <h2>Workout</h2>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Input
            placeholder="Tìm kiếm loại hoặc ghi chú"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
        <Col span={6}>
          <Select value={typeFilter} onChange={setTypeFilter} style={{ width: "100%" }}>
            <Select.Option value="All">Tất cả</Select.Option>
            {workoutTypes.map((type) => (
              <Select.Option key={type} value={type}>
                {type}
              </Select.Option>
            ))}
          </Select>
        </Col>
        <Col span={8}>
          <RangePicker value={dateRange} onChange={(dates) => setDateRange(dates || [])} style={{ width: "100%" }} />
        </Col>
        <Col span={4} style={{ textAlign: "right" }}>
          <Button type="primary" onClick={() => openModal(null)}>
            Thêm buổi tập
          </Button>
        </Col>
      </Row>

      <Table dataSource={filteredData} columns={columns} rowKey="id" pagination={{ pageSize: 6 }} />

      <Modal
        title={editing ? "Sửa buổi tập" : "Thêm buổi tập"}
        visible={visible}
        onOk={save}
        onCancel={() => setVisible(false)}
        okText="Lưu"
        cancelText="Hủy"
      >
        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          <DatePicker
            value={form.date ? moment(form.date, "YYYY-MM-DD") : null}
            onChange={(date) => setForm({ ...form, date: date ? date.format("YYYY-MM-DD") : "" })}
            style={{ width: "100%" }}
          />
          <Select
            value={form.type}
            onChange={(value) => setForm({ ...form, type: value })}
            style={{ width: "100%" }}
          >
            {workoutTypes.map((type) => (
              <Select.Option key={type} value={type}>
                {type}
              </Select.Option>
            ))}
          </Select>
          <InputNumber
            min={0}
            value={form.duration}
            onChange={(value) => setForm({ ...form, duration: value || 0 })}
            style={{ width: "100%" }}
            placeholder="Thời lượng (phút)"
          />
          <InputNumber
            min={0}
            value={form.calories}
            onChange={(value) => setForm({ ...form, calories: value || 0 })}
            style={{ width: "100%" }}
            placeholder="Calo"
          />
          <Input
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
            placeholder="Ghi chú"
          />
          <Select
            value={form.status}
            onChange={(value) => setForm({ ...form, status: value })}
            style={{ width: "100%" }}
          >
            {statuses.map((status) => (
              <Select.Option key={status} value={status}>
                {status}
              </Select.Option>
            ))}
          </Select>
        </Space>
      </Modal>
    </div>
  );
}
    