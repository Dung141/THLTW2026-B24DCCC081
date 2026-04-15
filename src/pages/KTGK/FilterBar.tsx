import { Input, Select, Space } from 'antd';
import { STATUS_OPTIONS } from './constants';

interface Props {
  searchText: string;
  setSearchText: (value: string) => void;
  statusFilter: string;
  setStatusFilter: (value: string) => void;
}

const FilterBar = ({
  searchText,
  setSearchText,
  statusFilter,
  setStatusFilter,
}: Props) => {
  return (
    <Space align="center" wrap style={{ marginBottom: 0, width: 'auto', justifyContent: 'flex-start' }}>
      <Input.Search
        placeholder="Tìm theo mã đơn hoặc khách hàng"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        style={{ width: 300 }}
      />

      <Select
        value={statusFilter}
        style={{ width: 220, minWidth: 180 }}
        onChange={setStatusFilter}
        options={[
          { label: 'Tất cả', value: 'all' },
          ...STATUS_OPTIONS,
        ]}
      />
    </Space>
  );
};

export default FilterBar;
