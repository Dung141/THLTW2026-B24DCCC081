export const formatCurrency = (value: number) => {
  return value.toLocaleString('vi-VN') + ' đ';
};

export const calculateTotal = (
  selectedProductIds: number[],
  products: any[],
) => {
  return selectedProductIds.reduce((total, productId) => {
    const product = products.find((item) => item.id === productId);
    return total + (product?.price || 0);
  }, 0);
};
