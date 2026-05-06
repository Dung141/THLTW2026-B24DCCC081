import { useMemo, useState } from "react";
import { Card, Row, Col, Modal, Input, Select, Tag, Space } from "antd";
import { exercises } from "./data";

export default function Exercise() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [groupFilter, setGroupFilter] = useState("All");
  const [levelFilter, setLevelFilter] = useState("All");

  const groups = useMemo(
    () => ["All", ...new Set(exercises.map((item) => item.group))],
    []
  );
  const levels = useMemo(
    () => ["All", ...new Set(exercises.map((item) => item.level))],
    []
  );

  const list = useMemo(
    () =>
      exercises.filter((item) => {
        const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
        const matchesGroup = groupFilter === "All" || item.group === groupFilter;
        const matchesLevel = levelFilter === "All" || item.level === levelFilter;
        return matchesSearch && matchesGroup && matchesLevel;
      }),
    [search, groupFilter, levelFilter]
  );

  return (
    <div style={{ marginTop: 24 }}>
      <h2>Exercise</h2>

      <Space direction="vertical" style={{ width: "100%", marginBottom: 16 }}>
        <Input
          placeholder="Tìm kiếm bài tập"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Space wrap>
          <Select value={groupFilter} onChange={setGroupFilter} style={{ minWidth: 160 }}>
            {groups.map((group) => (
              <Select.Option key={group} value={group}> {group} </Select.Option>
            ))}
          </Select>
          <Select value={levelFilter} onChange={setLevelFilter} style={{ minWidth: 160 }}>
            {levels.map((level) => (
              <Select.Option key={level} value={level}> {level} </Select.Option>
            ))}
          </Select>
        </Space>
      </Space>

      <Row gutter={[16, 16]}>
        {list.map((item) => (
          <Col span={8} key={item.id}>
            <Card
              hoverable
              onClick={() => {
                setSelected(item);
                setOpen(true);
              }}
              title={item.name}
            >
              <div>Nhóm: {item.group}</div>
              <div>Mức độ: {item.level}</div>
              <div>Calo: {item.calo}</div>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal
        title={selected?.name}
        visible={open}
        onCancel={() => setOpen(false)}
        footer={null}
      >
        {selected && (
          <div>
            <Space direction="vertical" style={{ width: "100%" }}>
              <div>
                <strong>Nhóm:</strong> {selected.group}
              </div>
              <div>
                <strong>Mức độ:</strong> {selected.level}
              </div>
              <div>
                <strong>Mô tả:</strong> {selected.desc}
              </div>
              <div>
                <strong>Calo:</strong> {selected.calo}
              </div>
              <div>
                <Tag color="blue">{selected.group}</Tag>
                <Tag color="green">{selected.level}</Tag>
              </div>
            </Space>
          </div>
        )}
      </Modal>
    </div>
  );
}
