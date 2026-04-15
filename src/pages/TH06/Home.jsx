import { Card, Row, Col, Select, Button, Space } from "antd";
import { useMemo, useState } from "react";

export default function Home({ destinations = [], onAddToItinerary = () => {} }) {
  const [type, setType] = useState("");
  const [sort, setSort] = useState("");

  const list = useMemo(() => {
    let filtered = [...destinations];
    if (type) {
      filtered = filtered.filter((d) => d.type === type);
    }
    if (sort === "cost") {
      filtered.sort((a, b) => {
        const totalA = a.cost.food + a.cost.transport + a.cost.hotel;
        const totalB = b.cost.food + b.cost.transport + b.cost.hotel;
        return totalA - totalB;
      });
    }
    if (sort === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    }
    return filtered;
  }, [destinations, type, sort]);

  return (
    <div>
      <h2>Khám phá điểm đến</h2>
      <Space wrap style={{ marginBottom: 16 }}>
        <Select
          style={{ minWidth: 180 }}
          placeholder="Lọc theo loại"
          value={type}
          onChange={setType}
          allowClear
        >
          <Select.Option value="beach">Biển</Select.Option>
          <Select.Option value="mountain">Núi</Select.Option>
          <Select.Option value="city">Thành phố</Select.Option>
        </Select>
        <Select
          style={{ minWidth: 180 }}
          placeholder="Sắp xếp"
          value={sort}
          onChange={setSort}
          allowClear
        >
          <Select.Option value="rating">Rating cao nhất</Select.Option>
          <Select.Option value="cost">Giá thấp nhất</Select.Option>
        </Select>
      </Space>

      <Row gutter={[16, 16]}>
        {list.map((item) => (
          <Col key={item.id} xs={24} sm={12} md={8}>
            <Card
              cover={
                item.image ? (
                  <img alt={item.name} src={item.image} />
                ) : (
                  <div style={{ height: 200, display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f5f5", color: "#999" }}>
                    Không có ảnh
                  </div>
                )
              }
              actions={[
                <Button type="link" onClick={() => onAddToItinerary(item)}>
                  Thêm lịch trình
                </Button>,
              ]}
            >
              <Card.Meta title={item.name} description={item.description} />
              <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, color: "rgba(0,0,0,0.65)" }}>
                <span>Rating: {item.rating}</span>
                <span>
                  Giá: {item.cost.food + item.cost.transport + item.cost.hotel}k
                </span>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
