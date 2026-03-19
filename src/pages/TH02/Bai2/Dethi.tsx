import { Button, List } from 'antd';
import { getData } from './storage';
import { useState } from 'react';

export default () => {

  const [de, setDe] = useState<any[]>([]);

  const tao = () => {

    const list =
      getData('cauhoi');

    if (list.length < 3) {

      alert('Khong du cau hoi');

      return;

    }

    const random =
      list
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);

    setDe(random);

  };

  return (

    <div>

      <h3>De thi</h3>

      <Button onClick={tao}>
        Tao de
      </Button>

      <List
        dataSource={de}
        renderItem={(i: any) =>
          <List.Item>
            {i.text}
          </List.Item>
        }
      />

    </div>

  );

};
