import React from 'react';
import { List, Button } from 'antd';
import { Subject } from '../types';

interface Props {
  subjects: Subject[];
  onDelete: (id: string) => void;
}

const SubjectList: React.FC<Props> = ({
  subjects,
  onDelete,
}) => {
  return (
    <List
      bordered
      dataSource={subjects}
      renderItem={(item) => (
        <List.Item
          actions={[
            <Button danger onClick={() => onDelete(item.id)}>
              Xóa
            </Button>,
          ]}
        >
          {item.name}
        </List.Item>
      )}
    />
  );
};
export default SubjectList;