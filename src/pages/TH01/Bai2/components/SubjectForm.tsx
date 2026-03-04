import React, { useState } from 'react';
import { Input, Button } from 'antd';

interface Props {
  onAdd: (name: string) => void;
}

const SubjectForm: React.FC<Props> = ({ onAdd }) => {
  const [name, setName] = useState('');

  const handleAdd = () => {
    if (!name.trim()) return;
    onAdd(name);
    setName('');
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <Input
        placeholder="Nhập tên môn học"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Button
        type="primary"
        onClick={handleAdd}
        style={{ marginTop: 10 }}
      >
        Thêm môn
      </Button>
    </div>
  );
};

export default SubjectForm;