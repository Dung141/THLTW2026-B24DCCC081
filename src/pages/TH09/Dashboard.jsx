import { Card } from "antd";
import dayjs from "dayjs";

export default function Dashboard({ tasks }) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === "done").length;
  const overdue = tasks.filter(
    (t) => t.status !== "done" && dayjs(t.deadline).isBefore(dayjs(), "day")
  ).length;

  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <Card title="Tổng số task">{total}</Card>
      <Card title="Hoàn thành">{done}</Card>
      <Card title="Quá hạn">{overdue}</Card>
    </div>
  );
}