import React, { useState, useEffect } from 'react';
import { Button, List, Card } from 'antd';
import { getData, setData } from '../Bai2/storage';

type HistoryItem = {
  player: string;
  computer: string;
  result: string;
  time: string;
};

const CHOICES = ['Keo', 'Bua', 'Bao'];

const decide = (p: string, c: string) => {
  if (p === c) return 'Hoa';
  if (p === 'Keo' && c === 'Bao') return 'Thang';
  if (p === 'Bao' && c === 'Bua') return 'Thang';
  if (p === 'Bua' && c === 'Keo') return 'Thang';
  return 'Thua';
};

const Bai1Page: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>(() => getData('rps-history'));
  const [last, setLast] = useState<HistoryItem | null>(null);

  useEffect(() => {
    setData('rps-history', history);
  }, [history]);

  const play = (player: string) => {
    const computer = CHOICES[Math.floor(Math.random() * CHOICES.length)];
    const result = decide(player, computer);
    const item: HistoryItem = { player, computer, result, time: new Date().toLocaleString() };
    setHistory([item, ...history]);
    setLast(item);
  };

  const clear = () => {
    setHistory([]);
    setLast(null);
    setData('rps-history', []);
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Bài 1 — Oẳn Tù Tì</h2>

      <Card style={{ marginBottom: 16 }}>
        <div style={{ marginBottom: 12 }}>
          {CHOICES.map((c) => (
            <Button key={c} type="primary" style={{ marginRight: 8 }} onClick={() => play(c)}>
              {c}
            </Button>
          ))}
          <Button danger style={{ marginLeft: 8 }} onClick={clear}>
            Xóa lịch sử
          </Button>
        </div>

        {last && (
          <div>
            <strong>Kết quả: </strong>
            Bạn: {last.player} — Máy: {last.computer} — {last.result}
          </div>
        )}
      </Card>

      <List
        header={<div>Lịch sử ván đấu</div>}
        dataSource={history}
        renderItem={(it: HistoryItem) => (
          <List.Item>
            {it.time} — Bạn: {it.player} — Máy: {it.computer} — <strong>{it.result}</strong>
          </List.Item>
        )}
      />
    </div>
  );
};

export default Bai1Page;
