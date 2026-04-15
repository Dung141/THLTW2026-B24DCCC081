export const customers = [
  { id: 1, name: 'Nguyen Van A' },
  { id: 2, name: 'Tran Thi B' },
  { id: 3, name: 'Le Van C' },
  { id: 4, name: 'Pham Thi D' },
];

export const products = [
  { id: 1, name: 'Laptop', price: 15000000 },
  { id: 2, name: 'Chuột', price: 300000 },
  { id: 3, name: 'Bàn phím', price: 800000 },
  { id: 4, name: 'Tai nghe', price: 1200000 },
  { id: 5, name: 'Màn hình', price: 5000000 },
];

export const defaultOrders = [
  {
    id: 'DH001',
    customerId: 1,
    orderDate: '2026-04-15',
    productIds: [1, 2],
    total: 15300000,
    status: 'pending',
  },
  {
    id: 'DH002',
    customerId: 2,
    orderDate: '2026-04-14',
    productIds: [3, 4],
    total: 2000000,
    status: 'shipping',
  },
];
