import { useState } from 'react';
import { Input, Button, List } from 'antd';
import { getData, setData } from './storage';

const KEY = 'khoi';

export default () => {

  const [name, setName] = useState('');

  const [list, setList] =
    useState<any[]>(getData(KEY));

  const add = () => {

    const newList = [
      ...list,
      { name }
    ];

    setList(newList);

    setData(KEY, newList);

  };

  return (

    <div>

      <h3>Khoi kien thuc</h3>

      <Input
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <Button onClick={add}>
        Them
      </Button>

      <List
        dataSource={list}
        renderItem={(i: any) =>
          <List.Item>
            {i.name}
          </List.Item>
        }
      />

    </div>

  );

};
