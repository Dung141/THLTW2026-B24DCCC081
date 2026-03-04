import React, { useState } from 'react';
import { Card, InputNumber, Button, Typography, Space } from 'antd';
import { generateRandomNumber, checkGuess } from './logic';
import { GameStatus } from './types';

const { Text, Title } = Typography;

const Bai1: React.FC = () => {
  const [target, setTarget] = useState<number>(generateRandomNumber());
  const [guess, setGuess] = useState<number | null>(null);
  const [message, setMessage] = useState<string>('');
  const [attempts, setAttempts] = useState<number>(10);
  const [status, setStatus] = useState<GameStatus>('playing');

  const handleGuess = () => {
    if (guess === null || status !== 'playing') return;

    const result = checkGuess(guess, target);
    setMessage(result);

    if (guess === target) {
      setStatus('win');
      return;
    }

    const newAttempts = attempts - 1;
    setAttempts(newAttempts);

    if (newAttempts === 0) {
      setStatus('lose');
      setMessage(`Bạn đã hết lượt! Số đúng là ${target}`);
    }
  };

  const handleReset = () => {
    setTarget(generateRandomNumber());
    setGuess(null);
    setMessage('');
    setAttempts(10);
    setStatus('playing');
  };

  return (
    <Card style={{ maxWidth: 500 }}>
      <Title level={3}>Game Đoán Số (1 - 100)</Title>

      <p>Còn lại: {attempts} lượt</p>

      <Space direction="vertical" style={{ width: '100%' }}>
        <InputNumber
          min={1}
          max={100}
          value={guess ?? undefined}
          onChange={(value) => setGuess(value)}
          disabled={status !== 'playing'}
          style={{ width: '100%' }}
        />

        <Button
          type="primary"
          onClick={handleGuess}
          disabled={status !== 'playing'}
        >
          Đoán
        </Button>

        {(status === 'win' || status === 'lose') && (
          <Button onClick={handleReset}>
            Chơi lại
          </Button>
        )}

        {message && (
          <Text
            type={
              status === 'win'
                ? 'success'
                : status === 'lose'
                ? 'danger'
                : undefined
            }
          >
            {message}
          </Text>
        )}
      </Space>
    </Card>
  );
};

export default Bai1;