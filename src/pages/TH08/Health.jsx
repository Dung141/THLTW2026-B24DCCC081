import { useMemo, useState } from "react";
import moment from "moment";
import {
  Table,
  Button,
  Modal,
  InputNumber,
  DatePicker,
  Popconfirm,
  Space,
  Tag,
} from "antd";
import { healthData as initialHealthData } from "./data";

const getBMIStatus = (bmi) => {
  if (bmi < 18.5) return { color: "blue", label: "Thiếu cân" };
  if (bmi < 25) return { color: "green", label: "Bình thường" };
  if (bmi < 30) return { color: "gold", label: "Thừa cân" };
  return { color: "red", label: "Béo phì" };
};

export default function Health() {
  const [data, setData] = useState(initialHealthData);
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    date: "",
    weight: 70,
    height: 170,
    pulse: 70,
    sleep: 7,
  });

  const openModal = (record) => {
    if (record) {
      setEditing(record);
      setForm(record);
    } else {
      setEditing(null);
      setForm({ date: "", weight: 70, height: 170, pulse: 70, sleep: 7 });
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

  const healthRows = useMemo(
    () =>
      data
        .map((item) => ({
          ...item,
          bmi: Number((item.weight / ((item.height / 100) ** 2)).toFixed(1)),
        }))
        .sort((a, b) => b.date.localeCompare(a.date)),
    [data]
  );

  const columns = [
    { title: "Ngày", dataIndex: "date", sorter: (a, b) => a.date.localeCompare(b.date) },
    { title: "Cân nặng (kg)", dataIndex: "weight" },
    { title: "Chiều cao (cm)", dataIndex: "height" },
    {
      title: "BMI",
      dataIndex: "bmi",
      render: (value) => <strong>{value}</strong>,
    },
    {
      title: "Phân loại",
      dataIndex: "bmi",
      render: (value) => {
        const status = getBMIStatus(value);
        return <Tag color={status.color}>{status.label}</Tag>;
      },
    },
    { title: "Nhịp tim (bpm)", dataIndex: "pulse" },
    { title: "Giờ ngủ", dataIndex: "sleep" },
    {
      title: "Hành động",
      render: (_, record) => (
        <Space>
          <Button type="link" onClick={() => openModal(record)}>
            Sửa
          </Button>
          <Popconfirm title="Xóa chỉ số này?" onConfirm={() => remove(record.id)}>
            <Button danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ marginTop: 24 }}>
      <h2>Health</h2>

      <Button type="primary" style={{ marginBottom: 16 }} onClick={() => openModal(null)}>
        Thêm chỉ số sức khỏe
      </Button>

      <Table dataSource={healthRows} columns={columns} rowKey="id" pagination={{ pageSize: 6 }} />

      <Modal
        title={editing ? "Sửa chỉ số sức khỏe" : "Thêm chỉ số sức khỏe"}
        visible={visible}
        onOk={save}
        onCancel={() => setVisible(false)}
        okText="Lưu"
        cancelText="Hủy"
      >
        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          <DatePicker
            style={{ width: "100%" }}
            value={form.date ? moment(form.date, "YYYY-MM-DD") : null}
            onChange={(value) => setForm({ ...form, date: value ? value.format("YYYY-MM-DD") : "" })}
          />
          <InputNumber
            min={0}
            value={form.weight}
            onChange={(value) => setForm({ ...form, weight: value || 0 })}
            style={{ width: "100%" }}
            placeholder="Cân nặng (kg)"
          />
          <InputNumber
            min={0}
            value={form.height}
            onChange={(value) => setForm({ ...form, height: value || 0 })}
            style={{ width: "100%" }}
            placeholder="Chiều cao (cm)"
          />
          <InputNumber
            min={0}
            value={form.pulse}
            onChange={(value) => setForm({ ...form, pulse: value || 0 })}
            style={{ width: "100%" }}
            placeholder="Nhịp tim (bpm)"
          />
          <InputNumber
            min={0}
            value={form.sleep}
            onChange={(value) => setForm({ ...form, sleep: value || 0 })}
            style={{ width: "100%" }}
            placeholder="Giờ ngủ"
          />
        </Space>
      </Modal>
    </div>
  );
}
