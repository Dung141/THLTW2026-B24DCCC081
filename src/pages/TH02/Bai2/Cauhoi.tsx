import { useState } from 'react';
import { Input, Button, Select, List } from 'antd';
import { getData, setData } from './storage';

const KEY = 'cauhoi';

export default () => {

  const [text, setText] = useState('');
  const [level, setLevel] = useState('');

  const [list, setList] =
    useState<any[]>(getData(KEY));

  const add = () => {

    const newList = [
      ...list,
      { text, level }
    ];

    setList(newList);

    setData(KEY, newList);

  };

  return (

    <div>

      <h3>Cau hoi</h3>

      <Input
        placeholder="Noi dung"
        onChange={e =>
          setText(e.target.value)
        }
      />

      <Select
        style={{ width: 200 }}
        onChange={setLevel}
        options={[
          { value: 'De' },
          { value: 'TB' },
          { value: 'Kho' },
          { value: 'RatKho' },
        ]}
      />

      <Button onClick={add}>
        Them
      </Button>

      <List
        dataSource={list}
        renderItem={(i: any) =>
          <List.Item>
            {i.text} - {i.level}
          </List.Item>
        }
      />

    </div>

  );

};
