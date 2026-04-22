import { useState } from "react";
import { Table, Button, Modal, Form, Input, Select, Tag, Space, Input as AntInput } from "antd";
import { posts as initialPosts } from "./data";

const { TextArea } = Input;
const { Option } = Select;

export default function ManagePost() {
  const [posts, setPosts] = useState(initialPosts);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [form] = Form.useForm();
  const [searchTitle, setSearchTitle] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  const showModal = (post = null) => {
    setEditingPost(post);
    setIsModalVisible(true);
    if (post) {
      form.setFieldsValue(post);
    } else {
      form.resetFields();
    }
  };

  const handleOk = () => {
    form.validateFields().then((values) => {
      if (editingPost) {
        // Edit existing post
        setPosts(posts.map(p => p.id === editingPost.id ? { ...p, ...values } : p));
      } else {
        // Add new post
        const newPost = {
          ...values,
          id: Date.now(),
          createdAt: new Date().toLocaleDateString('vi-VN'),
          views: 0
        };
        setPosts([...posts, newPost]);
      }
      setIsModalVisible(false);
      setEditingPost(null);
    });
  };

  const handleDelete = (id) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  const filteredPosts = posts.filter(post => {
    const matchTitle = post.title.toLowerCase().includes(searchTitle.toLowerCase());
    const matchStatus = !filterStatus || post.status === filterStatus;
    return matchTitle && matchStatus;
  });

  const columns = [
    {
      title: "Tiêu đề",
      dataIndex: "title",
      key: "title",
      ellipsis: true,
    },
    {
      title: "Tác giả",
      dataIndex: "author",
      key: "author",
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "Đã đăng" ? "green" : "orange"}>
          {status}
        </Tag>
      ),
    },
    {
      title: "Lượt xem",
      dataIndex: "views",
      key: "views",
    },
    {
      title: "Thao tác",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <Button type="link" onClick={() => showModal(record)}>
            Sửa
          </Button>
          <Button type="link" danger onClick={() => handleDelete(record.id)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: 20 }}>Quản lý bài viết</h2>

      <Space style={{ marginBottom: 20 }}>
        <AntInput
          placeholder="Tìm kiếm theo tiêu đề..."
          value={searchTitle}
          onChange={(e) => setSearchTitle(e.target.value)}
          style={{ width: 200 }}
        />
        <Select
          placeholder="Lọc theo trạng thái"
          value={filterStatus}
          onChange={setFilterStatus}
          style={{ width: 150 }}
          allowClear
        >
          <Option value="Nháp">Nháp</Option>
          <Option value="Đã đăng">Đã đăng</Option>
        </Select>
        <Button type="primary" onClick={() => showModal()}>
          Thêm bài viết
        </Button>
      </Space>

      <Table
        columns={columns}
        dataSource={filteredPosts}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingPost ? "Chỉnh sửa bài viết" : "Thêm bài viết mới"}
        open={isModalVisible}
        onOk={handleOk}
        onCancel={() => {
          setIsModalVisible(false);
          setEditingPost(null);
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="title"
            label="Tiêu đề"
            rules={[{ required: true, message: "Vui lòng nhập tiêu đề!" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="summary"
            label="Tóm tắt"
            rules={[{ required: true, message: "Vui lòng nhập tóm tắt!" }]}
          >
            <TextArea rows={3} />
          </Form.Item>

          <Form.Item
            name="content"
            label="Nội dung (Markdown)"
            rules={[{ required: true, message: "Vui lòng nhập nội dung!" }]}
          >
            <TextArea rows={10} />
          </Form.Item>

          <Form.Item
            name="author"
            label="Tác giả"
            rules={[{ required: true, message: "Vui lòng nhập tác giả!" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="image"
            label="URL hình ảnh"
            rules={[{ required: true, message: "Vui lòng nhập URL hình ảnh!" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="tags"
            label="Thẻ (phân cách bằng dấu phẩy)"
          >
            <Input placeholder="react, javascript, tutorial" />
          </Form.Item>

          <Form.Item
            name="status"
            label="Trạng thái"
            rules={[{ required: true, message: "Vui lòng chọn trạng thái!" }]}
          >
            <Select>
              <Option value="Nháp">Nháp</Option>
              <Option value="Đã đăng">Đã đăng</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
