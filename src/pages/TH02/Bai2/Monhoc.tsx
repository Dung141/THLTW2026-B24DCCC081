import { useState } from 'react';
import { Input, Button, List } from 'antd';
import { getData, setData } from './storage';

const KEY = 'mon';

export default () => {

  const [ma, setMa] = useState('');
  const [ten, setTen] = useState('');
  const [tc, setTc] = useState('');

  const [list, setList] =
    useState<any[]>(getData(KEY));

  const add = () => {

    const newList = [
      ...list,
      { ma, ten, tc }
    ];

    setList(newList);

    setData(KEY, newList);

  };

  return (

    <div>

      <h3>Mon hoc</h3>

      <Input placeholder="Ma"
        onChange={e => setMa(e.target.value)}
      />

      <Input placeholder="Ten"
        onChange={e => setTen(e.target.value)}
      />

      <Input placeholder="Tin chi"
        onChange={e => setTc(e.target.value)}
      />

      <Button onClick={add}>
        Them
      </Button>

      <List
        dataSource={list}
        renderItem={(i: any) =>
          <List.Item>
            {i.ma} - {i.ten} - {i.tc}
          </List.Item>
        }
      />

    </div>

  );

};
