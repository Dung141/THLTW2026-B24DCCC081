import { useMemo, useState } from "react";
import { Button, Card, Select, Space, Table, Alert } from "antd";
import { ArrowUpOutlined, ArrowDownOutlined, DeleteOutlined } from "@ant-design/icons";

const travelTimeBetween = (from, to) => {
  if (!from || !to) {
    return 0;
  }
  return from.type === to.type ? 1 : 2;
};

export default function Itinerary({ destinations = [], itinerary = [], setItinerary = () => {} }) {
  const [selectedDestination, setSelectedDestination] = useState(
    destinations.length > 0 ? destinations[0].id : null
  );

  const availableDestinations = destinations.filter(
    (destination) => !itinerary.some((item) => item.id === destination.id)
  );

  const totalTravelTime = useMemo(
    () =>
      itinerary.reduce((sum, item, index) => {
        if (index === 0) return 0;
        return sum + travelTimeBetween(itinerary[index - 1], item);
      }, 0),
    [itinerary]
  );

  const totalCost = useMemo(
    () =>
      itinerary.reduce(
        (sum, item) => sum + item.cost.food + item.cost.transport + item.cost.hotel,
        0
      ),
    [itinerary]
  );

  const addItem = () => {
    const destination = destinations.find((item) => item.id === selectedDestination);
    if (!destination) return;
    if (itinerary.some((item) => item.id === destination.id)) return;
    setItinerary([...itinerary, destination]);
  };

  const moveItem = (index, direction) => {
    const next = index + direction;
    if (next < 0 || next >= itinerary.length) return;
    const nextItinerary = [...itinerary];
    const temp = nextItinerary[index];
    nextItinerary[index] = nextItinerary[next];
    nextItinerary[next] = temp;
    setItinerary(nextItinerary);
  };

  const removeItem = (id) => {
    setItinerary(itinerary.filter((item) => item.id !== id));
  };

  const tableData = itinerary.map((item, index) => ({
    key: item.id,
    day: index + 1,
    ...item,
  }));

  const columns = [
    {
      title: "Ngày",
      dataIndex: "day",
      key: "day",
    },
    {
      title: "Điểm đến",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Loại",
      dataIndex: "type",
      key: "type",
    },
    {
      title: "Thời gian",
      dataIndex: "visitTime",
      key: "visitTime",
    },
    {
      title: "Chi phí (k)",
      key: "cost",
      render: (_, record) =>
        `${record.cost.food} + ${record.cost.transport} + ${record.cost.hotel}`,
    },
    {
      title: "Thao tác",
      key: "actions",
      render: (_, record, index) => (
        <Space>
          <Button
            icon={<ArrowUpOutlined />}
            disabled={index === 0}
            onClick={() => moveItem(index, -1)}
          />
          <Button
            icon={<ArrowDownOutlined />}
            disabled={index === itinerary.length - 1}
            onClick={() => moveItem(index, 1)}
          />
          <Button danger icon={<DeleteOutlined />} onClick={() => removeItem(record.id)} />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <h2>Tạo lịch trình du lịch</h2>
      <Card style={{ marginBottom: 16 }}>
        <Space wrap>
          <Select
            style={{ minWidth: 220 }}
            placeholder="Chọn điểm đến"
            value={selectedDestination}
            onChange={setSelectedDestination}
            options={availableDestinations.map((destination) => ({
              label: destination.name,
              value: destination.id,
            }))}
          />
          <Button type="primary" onClick={addItem} disabled={!selectedDestination}>
            Thêm vào lịch trình
          </Button>
        </Space>
      </Card>

      {itinerary.length === 0 ? (
        <Alert
          message="Bạn chưa thêm điểm đến nào vào lịch trình"
          description="Sử dụng tab Khám phá hoặc mục quản trị để thêm điểm đến trước khi tạo lịch trình."
          type="info"
          showIcon
        />
      ) : (
        <>
          <Table dataSource={tableData} columns={columns} pagination={false} />
          <Card style={{ marginTop: 16 }}>
            <p>Tổng số điểm đến: {itinerary.length}</p>
            <p>Tổng chi phí: {totalCost}k</p>
            <p>Thời gian di chuyển ước tính: {totalTravelTime} giờ</p>
          </Card>
        </>
      )}
    </div>
  );
}
