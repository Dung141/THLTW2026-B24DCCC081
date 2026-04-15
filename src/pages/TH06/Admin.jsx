import { useState } from "react";
import {
  Button,
  Table,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Upload,
  message,
  Space,
  Image,
} from "antd";
import {
  PlusOutlined,
  UploadOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

const typeOptions = [
  { value: "beach", label: "Biển" },
  { value: "mountain", label: "Núi" },
  { value: "city", label: "Thành phố" },
];

const getBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });

export default function Admin({ destinations = [], setDestinations = () => {} }) {
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [form] = Form.useForm();

  const openModal = (destination = null) => {
    if (destination) {
      setEditing(destination);
      setImagePreview(destination.image || "");
      form.setFieldsValue({
        ...destination,
        costFood: destination.cost?.food,
        costTransport: destination.cost?.transport,
        costHotel: destination.cost?.hotel,
      });
    } else {
      setEditing(null);
      setImagePreview("");
      form.resetFields();
    }
    setVisible(true);
  };

  const closeModal = () => {
    setVisible(false);
    setEditing(null);
    setImagePreview("");
    form.resetFields();
  };

  const handleFinish = async (values) => {
    const payload = {
      id: editing?.id || Date.now(),
      name: values.name,
      type: values.type,
      rating: values.rating,
      description: values.description,
      visitTime: values.visitTime,
      image: imagePreview,
      cost: {
        food: values.costFood,
        transport: values.costTransport,
        hotel: values.costHotel,
      },
    };

    if (editing) {
      setDestinations((prev) =>
        prev.map((item) => (item.id === editing.id ? payload : item))
      );
      message.success("Đã cập nhật điểm đến");
    } else {
      setDestinations((prev) => [payload, ...prev]);
      message.success("Đã thêm điểm đến mới");
    }
    closeModal();
  };

  const handleDelete = (id) => {
    setDestinations((prev) => prev.filter((item) => item.id !== id));
    message.success("Đã xóa điểm đến");
  };

  const uploadProps = {
    beforeUpload: async (file) => {
      const url = await getBase64(file);
      setImagePreview(url);
      return false;
    },
    showUploadList: false,
    accept: "image/*",
  };

  const columns = [
    {
      title: "Tên điểm đến",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Loại",
      dataIndex: "type",
      key: "type",
      render: (text) => typeOptions.find((item) => item.value === text)?.label || text,
    },
    {
      title: "Rating",
      dataIndex: "rating",
      key: "rating",
    },
    {
      title: "Chi phí",
      key: "cost",
      render: (_, record) =>
        `${record.cost.food}k + ${record.cost.transport}k + ${record.cost.hotel}k`,
    },
    {
      title: "Hình ảnh",
      dataIndex: "image",
      key: "image",
      render: (value) =>
        value ? <Image width={80} src={value} preview={false} alt="ảnh" /> : "Không có",
    },
    {
      title: "Thao tác",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => openModal(record)}>
            Sửa
          </Button>
          <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(record.id)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="th06-admin">
      <h2>Trang quản trị</h2>
      <Button type="primary" icon={<PlusOutlined />} onClick={() => openModal()}>
        Thêm điểm đến
      </Button>

      <Table
        style={{ marginTop: 16 }}
        dataSource={destinations}
        columns={columns}
        rowKey="id"
        pagination={{ pageSize: 5 }}
      />

      <Modal
        title={editing ? "Cập nhật điểm đến" : "Thêm điểm đến mới"}
        visible={visible}
        onCancel={closeModal}
        onOk={() => form.submit()}
        width={720}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item
            name="name"
            label="Tên điểm đến"
            rules={[{ required: true, message: "Vui lòng nhập tên điểm đến" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="type"
            label="Loại hình"
            rules={[{ required: true, message: "Vui lòng chọn loại hình" }]}
          >
            <Select options={typeOptions} />
          </Form.Item>
          <Form.Item
            name="rating"
            label="Rating"
            rules={[{ required: true, message: "Vui lòng nhập rating" }]}
          >
            <InputNumber min={0} max={5} step={0.1} style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item name="description" label="Mô tả">
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item name="visitTime" label="Thời gian tham quan">
            <Input placeholder="Ví dụ: 2 ngày" />
          </Form.Item>
          <Form.Item label="Hình ảnh">
            <Upload {...uploadProps}>
              <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
            </Upload>
            {imagePreview && (
              <div style={{ marginTop: 12 }}>
                <Image width={140} src={imagePreview} preview={false} alt="preview" />
              </div>
            )}
          </Form.Item>
          <Form.Item
            name="costFood"
            label="Chi phí ăn uống (k)"
            rules={[{ required: true, message: "Nhập chi phí ăn uống" }]}
          >
            <InputNumber min={0} style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item
            name="costTransport"
            label="Chi phí di chuyển (k)"
            rules={[{ required: true, message: "Nhập chi phí di chuyển" }]}
          >
            <InputNumber min={0} style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item
            name="costHotel"
            label="Chi phí lưu trú (k)"
            rules={[{ required: true, message: "Nhập chi phí lưu trú" }]}
          >
            <InputNumber min={0} style={{ width: "100%" }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
