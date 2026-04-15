import { Button, Card } from 'antd';
import { useMemo, useState } from 'react';
import FilterBar from './FilterBar';
import OrderFormModal from './OrderFormModal';
import OrderTable from './OrderTable';
import { customers, defaultOrders } from './data';

const KTGK = () => {
  const [orders, setOrders] = useState(defaultOrders);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [openModal, setOpenModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState<any>(null);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const customer = customers.find(
        (item) => item.id === order.customerId,
      );

      const matchSearch =
        order.id.toLowerCase().includes(searchText.toLowerCase()) ||
        customer?.name.toLowerCase().includes(searchText.toLowerCase());

      const matchStatus =
        statusFilter === 'all' || order.status === statusFilter;

      return matchSearch && matchStatus;
    });
  }, [orders, searchText, statusFilter]);

  const handleSubmit = (values: any) => {
    if (editingOrder) {
      setOrders((prev) =>
        prev.map((item) =>
          item.id === editingOrder.id ? values : item,
        ),
      );
    } else {
      setOrders((prev) => [...prev, values]);
    }

    setOpenModal(false);
    setEditingOrder(null);
  };

  const handleEdit = (order: any) => {
    setEditingOrder(order);
    setOpenModal(true);
  };

  const handleCancelOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((item) =>
        item.id === orderId
          ? { ...item, status: 'cancelled' }
          : item,
      ),
    );
  };

  return (
    <Card title="Quản lý đơn hàng">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 16,
          marginBottom: 20,
        }}
      >
        <Button
          type="primary"
          onClick={() => {
            setEditingOrder(null);
            setOpenModal(true);
          }}
        >
          Thêm đơn hàng
        </Button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <FilterBar
            searchText={searchText}
            setSearchText={setSearchText}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
          />
        </div>
      </div>

      <OrderTable
        orders={filteredOrders}
        onEdit={handleEdit}
        onCancel={handleCancelOrder}
      />

      <OrderFormModal
        open={openModal}
        onCancel={() => {
          setOpenModal(false);
          setEditingOrder(null);
        }}
        onSubmit={handleSubmit}
        editingOrder={editingOrder}
        orders={orders}
      />
    </Card>
  );
};

export default KTGK;
