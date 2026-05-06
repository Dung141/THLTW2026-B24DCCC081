import { Card, Timeline, Row, Col } from "antd";
import { Column, Line } from "@ant-design/charts";
import { workouts, healthData, goals } from "./data";

const formatDate = (value) => value?.replace(/-/g, "/") || "";

const calcStreak = (items) => {
  const dates = [...new Set(items.map((item) => item.date))].sort((a, b) => (a < b ? 1 : -1));
  let streak = 0;
  let lastDate = null;

  dates.forEach((date) => {
    const current = new Date(date);
    if (!lastDate) {
      streak = 1;
    } else {
      const diff = Math.round((lastDate - current) / (1000 * 60 * 60 * 24));
      streak = diff === 1 ? streak + 1 : 1;
    }
    lastDate = current;
  });

  return streak;
};

export default function Dashboard() {
  const total = workouts.length;
  const calories = workouts.reduce((sum, w) => sum + w.calories, 0);
  const streak = calcStreak(workouts);
  const doneGoals = goals.filter((item) => item.status === "Done").length;

  const columnData = workouts.map((item, index) => ({
    week: `W${index + 1}`,
    value: item.duration,
    type: item.type,
  }));

  const lineData = healthData.map((h) => ({
    date: h.date,
    weight: h.weight,
  }));

  return (
    <div>
      <h2>Dashboard</h2>

      <Row gutter={[16, 16]}>
        <Col span={6}>
          <Card bordered>
            <div>Tổng buổi</div>
            <div style={{ fontSize: 24, fontWeight: 600 }}>{total}</div>
          </Card>
        </Col>
        <Col span={6}>
          <Card bordered>
            <div>Tổng calo</div>
            <div style={{ fontSize: 24, fontWeight: 600 }}>{calories}</div>
          </Card>
        </Col>
        <Col span={6}>
          <Card bordered>
            <div>Streak</div>
            <div style={{ fontSize: 24, fontWeight: 600 }}>{streak} ngày</div>
          </Card>
        </Col>
        <Col span={6}>
          <Card bordered>
            <div>Mục tiêu hoàn thành</div>
            <div style={{ fontSize: 24, fontWeight: 600 }}>{doneGoals}/{goals.length}</div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col span={12}>
          <Card title="Buổi tập theo tuần" bordered>
            <Column
              data={columnData}
              xField="week"
              yField="value"
              seriesField="type"
              color={['#4B7BF5', '#F2775A', '#73CA8D']}
              columnStyle={{ radius: [4, 4, 0, 0] }}
            />
          </Card>
        </Col>
        <Col span={12}>
          <Card title="Cân nặng theo thời gian" bordered>
            <Line
              data={lineData}
              xField="date"
              yField="weight"
              point={{ size: 4 }}
              smooth
            />
          </Card>
        </Col>
      </Row>

      <Card title="Timeline gần nhất" style={{ marginTop: 16 }} bordered>
        <Timeline
          items={workouts.slice(0, 5).map((item) => ({
            children: `${formatDate(item.date)} - ${item.type} (${item.duration} phút)`,
          }))}
        />
      </Card>
    </div>
  );
}
