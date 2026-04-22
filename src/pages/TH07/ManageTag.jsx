import { useState } from "react";
import { Table, Button, Modal, Form, Input, Space, Popconfirm } from "antd";
import { tags as initialTags } from "./data";

export default function ManageTag() {
  const [tags, setTags] = useState(initialTags);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTag, setEditingTag] = useState(null);
  const [form] = Form.useForm();

  const showModal = (tag = null) => {
    setEditingTag(tag);
    setIsModalVisible(true);
    if (tag) {
      form.setFieldsValue({ name: tag });
    } else {
      form.resetFields();
    }
  };

  const handleOk = () => {
    form.validateFields().then((values) => {
      if (editingTag) {
        // Edit existing tag
        setTags(tags.map(t => t === editingTag ? values.name : t));
      } else {
        // Add new tag
        setTags([...tags, values.name]);
      }
      setIsModalVisible(false);
      setEditingTag(null);
    });
  };

  const handleDelete = (tagToDelete) => {
    setTags(tags.filter(t => t !== tagToDelete));
  };

  const columns = [
    {
      title: "Tên thẻ",
      dataIndex: "name",
      key: "name",
      render: (text) => text,
    },
    {
      title: "Thao tác",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <Button type="link" onClick={() => showModal(record)}>
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc muốn xóa thẻ này?"
            onConfirm={() => handleDelete(record)}
            okText="Có"
            cancelText="Không"
          >
            <Button type="link" danger>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: 20 }}>Quản lý thẻ</h2>

      <Button
        type="primary"
        onClick={() => showModal()}
        style={{ marginBottom: 20 }}
      >
        Thêm thẻ mới
      </Button>

      <Table
        columns={columns}
        dataSource={tags.map(tag => ({ name: tag }))}
        rowKey="name"
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingTag ? "Chỉnh sửa thẻ" : "Thêm thẻ mới"}
        open={isModalVisible}
        onOk={handleOk}
        onCancel={() => {
          setIsModalVisible(false);
          setEditingTag(null);
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Tên thẻ"
            rules={[
              { required: true, message: "Vui lòng nhập tên thẻ!" },
              { 
                validator: (_, value) => {
                  if (editingTag && value === editingTag) return Promise.resolve();
                  if (tags.includes(value)) {
                    return Promise.reject(new Error("Thẻ này đã tồn tại!"));
                  }
                  return Promise.resolve();
                }
              }
            ]}
          >
            <Input placeholder="Nhập tên thẻ..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
