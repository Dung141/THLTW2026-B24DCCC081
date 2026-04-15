import { DatePicker, Form, Input, Modal, Select } from 'antd';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { customers, products } from './data';
import { ORDER_STATUS } from './constants';
import { calculateTotal, formatCurrency } from './utils';

interface Props {
  open: boolean;
  onCancel: () => void;
  onSubmit: (values: any) => void;
  editingOrder: any;
  orders: any[];
}

const OrderFormModal = ({
  open,
  onCancel,
  onSubmit,
  editingOrder,
  orders,
}: Props) => {
  const [form] = Form.useForm();
  const [selectedProducts, setSelectedProducts] = useState<number[]>([]);

  useEffect(() => {
    if (editingOrder) {
      form.setFieldsValue({
        ...editingOrder,
        orderDate: dayjs(editingOrder.orderDate),
      });
      setSelectedProducts(editingOrder.productIds || []);
    } else {
      form.resetFields();
      setSelectedProducts([]);
    }
  }, [editingOrder, form]);

  const total = calculateTotal(selectedProducts, products);

  const handleFinish = (values: any) => {
    const isDuplicate = orders.some(
      (item) =>
        item.id === values.id && item.id !== editingOrder?.id,
    );

    if (isDuplicate) {
      form.setFields([
        {
          name: 'id',
          errors: ['Mã đơn hàng đã tồn tại'],
        },
      ]);
      return;
    }

    onSubmit({
      ...values,
      orderDate: values.orderDate.format('YYYY-MM-DD'),
      total,
    });
  };

  return (
    <Modal
      visible={open}
      title={editingOrder ? 'Chỉnh sửa đơn hàng' : 'Thêm đơn hàng'}
      onCancel={onCancel}
      onOk={() => form.submit()}
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Form.Item
          label="Mã đơn hàng"
          name="id"
          rules={[{ required: true, message: 'Không được để trống' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Khách hàng"
          name="customerId"
          rules={[{ required: true, message: 'Vui lòng chọn khách hàng' }]}
        >
          <Select
            options={customers.map((item) => ({
              label: item.name,
              value: item.id,
            }))}
          />
        </Form.Item>

        <Form.Item
          label="Ngày đặt hàng"
          name="orderDate"
          rules={[{ required: true, message: 'Vui lòng chọn ngày đặt hàng' }]}
        >
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          label="Sản phẩm"
          name="productIds"
          rules={[{ required: true, message: 'Chọn ít nhất 1 sản phẩm' }]}
        >
          <Select
            mode="multiple"
            onChange={setSelectedProducts}
            options={products.map((item) => ({
              label: `${item.name} - ${formatCurrency(item.price)}`,
              value: item.id,
            }))}
          />
        </Form.Item>

        <Form.Item
          label="Trạng thái"
          name="status"
          rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
        >
          <Select
            options={Object.entries(ORDER_STATUS).map(([key, value]) => ({
              label: value,
              value: key,
            }))}
          />
        </Form.Item>

        <Form.Item label="Tổng tiền">
          <Input value={formatCurrency(total)} disabled />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default OrderFormModal;
