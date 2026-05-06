import { useState } from "react";
import {
  Card,
  Progress,
  Button,
  Drawer,
  Input,
  Segmented,
  Popconfirm,
  InputNumber,
  Select,
  Space,
} from "antd";
import { goals as initialGoals } from "./data";

const statusOptions = ["Doing", "Done", "Cancelled"];
const types = ["Giảm cân", "Tăng cơ", "Cải thiện sức bền", "Khác"];

export default function Goal() {
  const [data, setData] = useState(initialGoals);
  const [visible, setVisible] = useState(false);
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState({
    name: "",
    type: types[0],
    target: 0,
    current: 0,
    status: "Doing",
  });

  const filteredGoals = data.filter((goal) =>
    filter === "All" ? true : goal.status === filter
  );

  const addGoal = () => {
    const item = {
      ...form,
      id: Date.now(),
    };
    setData([...data, item]);
    setVisible(false);
    setForm({ name: "", type: types[0], target: 0, current: 0, status: "Doing" });
  };

  const updateGoal = (id, update) => {
    setData(data.map((goal) => (goal.id === id ? { ...goal, ...update } : goal)));
  };

  const removeGoal = (id) => {
    setData(data.filter((goal) => goal.id !== id));
  };

  const getPercent = (goal) => {
    if (!goal.target) return 0;
    return Math.min(100, Math.round((goal.current / goal.target) * 100));
  };

  return (
    <div style={{ marginTop: 24 }}>
      <h2>Goal</h2>

      <Space style={{ marginBottom: 16 }}>
        <Segmented
          options={["All", "Doing", "Done", "Cancelled"]}
          value={filter}
          onChange={setFilter}
        />
        <Button type="primary" onClick={() => setVisible(true)}>
          Thêm mục tiêu
        </Button>
      </Space>

      {filteredGoals.map((goal) => (
        <Card
          key={goal.id}
          title={goal.name}
          style={{ marginBottom: 16 }}
          extra={
            <Popconfirm title="Xóa mục tiêu?" onConfirm={() => removeGoal(goal.id)}>
              <Button danger size="small">
                Xóa
              </Button>
            </Popconfirm>
          }
        >
          <Space direction="vertical" style={{ width: "100%" }}>
            <div>Loại: {goal.type}</div>
            <div>Tiến độ: {goal.current}/{goal.target}</div>
            <Progress percent={getPercent(goal)} />
            <Space wrap>
              <InputNumber
                min={0}
                value={goal.current}
                onChange={(value) => updateGoal(goal.id, { current: value || 0 })}
                placeholder="Đã đạt"
              />
              <InputNumber
                min={0}
                value={goal.target}
                onChange={(value) => updateGoal(goal.id, { target: value || 0 })}
                placeholder="Mục tiêu"
              />
              <Select
                value={goal.status}
                onChange={(value) => updateGoal(goal.id, { status: value })}
                style={{ minWidth: 160 }}
              >
                {statusOptions.map((status) => (
                  <Select.Option key={status} value={status}>
                    {status}
                  </Select.Option>
                ))}
              </Select>
            </Space>
          </Space>
        </Card>
      ))}

      <Drawer
        title="Thêm mục tiêu mới"
        placement="right"
        closable
        onClose={() => setVisible(false)}
        visible={visible}
        width={360}
      >
        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          <Input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Tên mục tiêu"
          />
          <Select
            value={form.type}
            onChange={(value) => setForm({ ...form, type: value })}
            style={{ width: "100%" }}
          >
            {types.map((type) => (
              <Select.Option key={type} value={type}>
                {type}
              </Select.Option>
            ))}
          </Select>
          <InputNumber
            min={0}
            value={form.target}
            onChange={(value) => setForm({ ...form, target: value || 0 })}
            style={{ width: "100%" }}
            placeholder="Mục tiêu"
          />
          <InputNumber
            min={0}
            value={form.current}
            onChange={(value) => setForm({ ...form, current: value || 0 })}
            style={{ width: "100%" }}
            placeholder="Đã đạt"
          />
          <Select
            value={form.status}
            onChange={(value) => setForm({ ...form, status: value })}
            style={{ width: "100%" }}
          >
            {statusOptions.map((status) => (
              <Select.Option key={status} value={status}>
                {status}
              </Select.Option>
            ))}
          </Select>
          <Button type="primary" block onClick={addGoal}>
            Lưu
          </Button>
        </Space>
      </Drawer>
    </div>
  );
}
