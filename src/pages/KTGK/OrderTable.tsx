import { Button, message, Modal, Space, Table, Tag } from 'antd';
import { customers } from './data';
import { ORDER_STATUS } from './constants';
import { formatCurrency } from './utils';

interface Props {
  orders: any[];
  onEdit: (order: any) => void;
  onCancel: (id: string) => void;
}

const OrderTable = ({ orders, onEdit, onCancel }: Props) => {
  const columns = [
    {
      title: 'Mã đơn hàng',
      dataIndex: 'id',
    },
    {
      title: 'Khách hàng',
      dataIndex: 'customerId',
      render: (customerId: number) => {
        const customer = customers.find((item) => item.id === customerId);
        return customer?.name;
      },
    },
    {
      title: 'Ngày đặt hàng',
      dataIndex: 'orderDate',
      sorter: (a: any, b: any) =>
        new Date(a.orderDate).getTime() - new Date(b.orderDate).getTime(),
    },
    {
      title: 'Tổng tiền',
      dataIndex: 'total',
      render: (value: number) => formatCurrency(value),
      sorter: (a: any, b: any) => a.total - b.total,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      render: (status: string) => <Tag>{ORDER_STATUS[status as keyof typeof ORDER_STATUS]}</Tag>,
    },
    {
      title: 'Hành động',
      render: (_: any, record: any) => (
        <Space>
          <Button type="primary" onClick={() => onEdit(record)}>
            Sửa
          </Button>

          <Button
            danger
            onClick={() => {
              if (record.status !== 'pending') {
                message.error(
                  'Chỉ được hủy đơn hàng ở trạng thái chờ xác nhận',
                );
                return;
              }

              Modal.confirm({
                title: 'Xác nhận hủy đơn hàng',
                content: `Bạn có chắc muốn hủy đơn ${record.id}?`,
                onOk: () => onCancel(record.id),
              });
            }}
          >
            Hủy
          </Button>
        </Space>
      ),
    },
  ];

  return <Table rowKey="id" columns={columns} dataSource={orders} />;
};

export default OrderTable;
