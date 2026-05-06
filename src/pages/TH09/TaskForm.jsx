import { Modal, Form, Input, DatePicker, Select } from "antd";
import { useEffect } from "react";
import dayjs from "dayjs";
import { STATUS } from "./data";

const priorityOptions = [
  { label: "Cao", value: "high" },
  { label: "Trung bình", value: "medium" },
  { label: "Thấp", value: "low" },
];

const statusOptions = STATUS.map((status) => ({
  label: status.title,
  value: status.id,
}));

export default function TaskForm({ open, onClose, onSave, edit }) {
  const [form] = Form.useForm();

  useEffect(() => {
    if (open) {
      form.setFieldsValue({
        name: edit?.name || "",
        description: edit?.description || "",
        deadline: edit?.deadline ? dayjs(edit.deadline) : null,
        priority: edit?.priority || "medium",
        status: edit?.status || "todo",
        tags: edit?.tags || [],
      });
    } else {
      form.resetFields();
    }
  }, [edit, form, open]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      onSave(values);
      form.resetFields();
    } catch (errorInfo) {
      // Validation failed
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      visible={open}
      title={edit ? "Chỉnh sửa task" : "Thêm task"}
      okText="Lưu"
      onOk={handleOk}
      onCancel={handleCancel}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Tên task"
          rules={[{ required: true, message: "Vui lòng nhập tên task" }]}
        >
          <Input placeholder="Tên task" />
        </Form.Item>

        <Form.Item name="description" label="Mô tả">
          <Input.TextArea rows={3} placeholder="Mô tả task" />
        </Form.Item>

        <Form.Item
          name="deadline"
          label="Deadline"
          rules={[{ required: true, message: "Vui lòng chọn deadline" }]}
        >
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item name="priority" label="Mức độ ưu tiên">
          <Select options={priorityOptions} />
        </Form.Item>

        <Form.Item name="status" label="Trạng thái">
          <Select options={statusOptions} />
        </Form.Item>

        <Form.Item name="tags" label="Tags">
          <Select
            mode="tags"
            tokenSeparators={[","]}
            placeholder="Nhập tag và nhấn Enter"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}
