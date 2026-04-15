import { Alert, Card, Col, Row, Statistic } from "antd";
// import { Pie } from "@ant-design/charts";

export default function Budget({ itinerary = [], budgetLimit = 1000 }) {
  const totals = itinerary.reduce(
    (sum, item) => {
      const cost = item.cost || { food: 0, transport: 0, hotel: 0 };
      return {
        food: sum.food + cost.food,
        transport: sum.transport + cost.transport,
        hotel: sum.hotel + cost.hotel,
      };
    },
    { food: 0, transport: 0, hotel: 0 }
  );

  const total = totals.food + totals.transport + totals.hotel;
  const percent = budgetLimit > 0 ? Math.min(100, Math.round((total / budgetLimit) * 100)) : 0;

  const pieData = [
    { type: "Ăn uống", value: totals.food },
    { type: "Di chuyển", value: totals.transport },
    { type: "Lưu trú", value: totals.hotel },
  ].filter((item) => item.value > 0);

// const config = {
  //   appendPadding: 10,
  //   data: pieData,
  //   angleField: "value",
  //   colorField: "type",
  //   radius: 0.8,
  //   label: {
  //     type: "spider",
  //     labelHeight: 30,
  //     content: "{name}: {value}",
  //   },
  //   interactions: [{ type: "element-active" }],
  //   statistic: {
  //     title: false,
  //     content: {
  //       style: { fontSize: "16px" },
  //       formatter: () => `Tổng ${total}k`,
  //     },
  //   },
  // };

  return (
    <div>
      <h2>Quản lý ngân sách</h2>
      {itinerary.length === 0 ? (
        <Alert
          message="Chưa có lịch trình"
          description="Vui lòng thêm điểm đến vào lịch trình để xem ngân sách."
          type="info"
          showIcon
        />
      ) : (
        <>
          <Alert
            message={
              total > budgetLimit
                ? "⚠️ Ngân sách đã vượt hạn mức"
                : "Ngân sách đang trong giới hạn"
            }
            description={`Tổng chi phí hiện tại ${total}k, hạn mức ${budgetLimit}k.`}
            type={total > budgetLimit ? "warning" : "success"}
            showIcon
            style={{ marginBottom: 16 }}
          />
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} md={8}>
              <Card>
                <Statistic title="Tổng chi phí" value={`${total}k`} />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card>
                <Statistic title="Ngân sách" value={`${budgetLimit}k`} />
              </Card>
            </Col>
            <Col xs={24} sm={24} md={8}>
              <Card>
                <Statistic title="Tiến độ" value={`${percent}%`} />
              </Card>
            </Col>
          </Row>
          <div style={{ marginTop: 24, minHeight: 380 }}>
            <div style={{ textAlign: "center", padding: "20px" }}>
              <h3>Phân bổ chi phí</h3>
              <div style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap" }}>
                {pieData.map((item, index) => (
                  <div key={index} style={{ margin: "10px", textAlign: "center" }}>
                    <div style={{
                      width: "100px",
                      height: "100px",
                      borderRadius: "50%",
                      backgroundColor: ["#1890ff", "#52c41a", "#faad14"][index % 3],
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontWeight: "bold"
                    }}>
                      {item.value}k
                    </div>
                    <div style={{ marginTop: "8px" }}>{item.type}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
