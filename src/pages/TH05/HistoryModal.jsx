import React from "react";
import { Modal, Timeline, Tag, Empty } from "antd";
import { CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";

export default function HistoryModal({ open, data, onClose }) {
  const items = data.map(h => ({
    label: h.time,
    children: (
      <div>
        <strong>{h.applicantName || "N/A"}</strong> - {h.action === "APPROVED" ? "Duyệt" : "Từ chối"}
        {h.note && <p style={{ marginTop: 4, color: "#666" }}>Lý do: {h.note}</p>}
      </div>
    ),
    dot: h.action === "APPROVED" ? 
      <CheckCircleOutlined style={{ fontSize: 16, color: "#52c41a" }} /> :
      <CloseCircleOutlined style={{ fontSize: 16, color: "#f5222d" }} />
  }));

  return (
    <Modal 
      title="Lịch sử thao tác" 
      open={open} 
      onCancel={onClose} 
      footer={null}
      width={600}
    >
      {items.length > 0 ? (
        <Timeline items={items} />
      ) : (
        <Empty description="Chưa có lịch sử thao tác" />
      )}
    </Modal>
  );
}
